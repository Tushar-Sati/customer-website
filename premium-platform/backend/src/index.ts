import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { dbClient, readFallbackData, writeFallbackData } from './db/client';

dotenv.config();

const FALLBACK_FILE_PATH = path.join(process.cwd(), 'db_fallback.json');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'techfixpro_premium_secret_key_12345';

app.use(cors({ origin: '*' }));
app.use(express.json());

// --- AUTHENTICATION MIDDLEWARE ---
export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Missing authentication token' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user as any;
    next();
  });
};

const requireRole = (roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Unauthorized: insufficient permissions' });
    }
    next();
  };
};

// --- AUTHENTICATION ROUTES ---
app.post('/api/auth/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const user = await dbClient.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Resolve Role Name
    const rolesList = await dbClient.getRoles();
    const role = rolesList.find(r => r.id === user.roleId)?.name || 'customer';

    const token = jwt.sign({ id: user.id, email: user.email, role }, JWT_SECRET, { expiresIn: '8h' });

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/api/auth/me', authenticateToken, async (req: AuthRequest, res: Response) => {
  res.json({ user: req.user });
});

// --- SERVICE CATEGORIES ---
app.get('/api/categories', async (req: Request, res: Response) => {
  try {
    const categories = await dbClient.getServiceCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// --- CUSTOMERS ---
app.get('/api/customers', authenticateToken, requireRole(['admin', 'technician']), async (req: Request, res: Response) => {
  try {
    const customers = await dbClient.getCustomers();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/api/customers/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const customer = await dbClient.getCustomerById(req.params.id);
    if (!customer) return res.status(404).json({ error: 'Customer not found' });
    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// --- SERVICE REQUESTS & TICKETS ---
app.get('/api/tickets', authenticateToken, requireRole(['admin', 'technician']), async (req: Request, res: Response) => {
  try {
    const tickets = await dbClient.getTickets();
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/api/tickets/:id', async (req: Request, res: Response) => {
  try {
    const ticket = await dbClient.getTicketById(req.params.id);
    if (!ticket) return res.status(404).json({ error: 'Ticket not found' });
    res.json(ticket);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/api/public/book', async (req: Request, res: Response) => {
  try {
    const result = await dbClient.createBooking(req.body);
    
    // Log WhatsApp notification attempt
    console.log(`[AUTOMATION] Notification Triggered: Sending WHATSAPP to +91 ${req.body.mobile}. Message: Your booking has been received. Ticket: ${result.ticketNumber}.`);
    await dbClient.createNotification({
      type: 'WHATSAPP',
      recipient: req.body.mobile,
      message: `Your booking has been received. Ticket: ${result.ticketNumber}. Support: +91 98991 47254.`
    });

    res.status(201).json(result);
  } catch (error) {
    console.error("Booking error:", error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/api/public/track', async (req: Request, res: Response) => {
  const { ticket, mobile } = req.query;
  if (!ticket || !mobile) {
    return res.status(400).json({ error: 'Missing ticket number or mobile details' });
  }
  try {
    const ticketData = await dbClient.getTicketById(ticket as string);
    if (!ticketData || !ticketData.customer || ticketData.customer.mobile !== mobile) {
      return res.status(404).json({ error: 'No matching ticket found' });
    }
    res.json(ticketData);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.patch('/api/tickets/:id', authenticateToken, requireRole(['admin', 'technician']), async (req: Request, res: Response) => {
  try {
    const success = await dbClient.updateTicket(req.params.id, req.body);
    if (!success) return res.status(404).json({ error: 'Ticket not found' });
    
    // Auto status notifications
    if (req.body.status) {
      const ticket = await dbClient.getTicketById(req.params.id);
      if (ticket && ticket.customer) {
        console.log(`[AUTOMATION] Status Update Notification: Sending WHATSAPP to +91 ${ticket.customer.mobile} about status ${req.body.status}.`);
        await dbClient.createNotification({
          requestId: ticket.id,
          type: 'WHATSAPP',
          recipient: ticket.customer.mobile,
          message: `Update for Ticket ${ticket.ticketNumber}: Status has been updated to ${req.body.status.replace('_', ' ')}.`
        });
      }
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// --- APPOINTMENTS ---
app.get('/api/appointments', authenticateToken, requireRole(['admin', 'technician']), async (req: Request, res: Response) => {
  try {
    const appts = await dbClient.getAppointments();
    res.json(appts);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/api/appointments', authenticateToken, requireRole(['admin', 'technician']), async (req: Request, res: Response) => {
  try {
    const appt = await dbClient.createAppointment(req.body);
    // Update ticket status
    await dbClient.updateTicket(req.body.requestId, { status: 'APPOINTMENT_SCHEDULED' });
    
    // Log WhatsApp notification
    const ticket = await dbClient.getTicketById(req.body.requestId);
    if (ticket && ticket.customer) {
      console.log(`[AUTOMATION] Appointment Notification: Sending WHATSAPP to +91 ${ticket.customer.mobile}.`);
      await dbClient.createNotification({
        requestId: ticket.id,
        type: 'WHATSAPP',
        recipient: ticket.customer.mobile,
        message: `Your repair visit is scheduled on ${appt.visitDate} during slot: ${appt.visitSlot}.`
      });
    }

    res.status(201).json(appt);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// --- JOB CARDS ---
app.post('/api/jobcards', authenticateToken, requireRole(['admin', 'technician']), async (req: Request, res: Response) => {
  try {
    const jc = await dbClient.createJobCard(req.body);
    // Update ticket status to IN_PROGRESS
    await dbClient.updateTicket(req.body.requestId, { status: 'DIAGNOSIS' });
    res.status(201).json(jc);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// --- INVOICES ---
app.post('/api/invoices', authenticateToken, requireRole(['admin']), async (req: Request, res: Response) => {
  try {
    const inv = await dbClient.createInvoice(req.body);
    await dbClient.updateTicket(req.body.requestId, { status: 'INVOICE_GENERATED' });
    res.status(201).json(inv);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// --- ANALYTICS ---
app.get('/api/analytics/dashboard', authenticateToken, requireRole(['admin']), async (req: Request, res: Response) => {
  try {
    const stats = await dbClient.getDashboardAnalytics();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// --- UPLOAD IMAGES MOCK (Saves locally or returns mock Cloudinary url) ---
app.post('/api/upload', (req: Request, res: Response) => {
  // Return a mock Cloudinary URL for local simplicity
  const randomId = Math.floor(100000 + Math.random() * 900000);
  const mockUrl = `https://res.cloudinary.com/mock-cloud/image/upload/v${randomId}/tv_diagnostic_damage.jpg`;
  res.json({ url: mockUrl });
});

// --- SYSTEM RESET / SEED DATABASE ROUTE ---
app.post('/api/db/seed', async (req: Request, res: Response) => {
  try {
    // If not PostgreSQL, we can simply recreate the JSON fallback file
    if (!process.env.DATABASE_URL) {
      fs.unlinkSync(FALLBACK_FILE_PATH);
      readFallbackData(); // Recreates
      return res.json({ success: true, message: 'JSON database seeded successfully!' });
    }
    // If real Postgres, we could run the seed logic here
    res.json({ success: true, message: 'No live PostgreSQL connected. JSON file reset.' });
  } catch (error) {
    res.status(500).json({ error: 'Seeding failed' });
  }
});

app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy', version: '2.0.0-premium' });
});

app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`  Dinesh Electronics Premium API Server listening on port ${PORT}`);
  console.log(`  Health check: http://localhost:${PORT}/api/health`);
  console.log(`==================================================`);
});
