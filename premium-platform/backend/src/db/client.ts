import { db } from './index';
import * as schema from './schema';
import { eq, desc, sql } from 'drizzle-orm';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

// Types representation
export type Role = typeof schema.roles.$inferSelect;
export type User = typeof schema.users.$inferSelect;
export type Customer = typeof schema.customers.$inferSelect;
export type ServiceCategory = typeof schema.serviceCategories.$inferSelect;
export type ServiceRequest = typeof schema.serviceRequests.$inferSelect;
export type Appointment = typeof schema.appointments.$inferSelect;
export type JobCard = typeof schema.jobCards.$inferSelect;
export type Invoice = typeof schema.invoices.$inferSelect;
export type Notification = typeof schema.notifications.$inferSelect;
export type UploadedFile = typeof schema.uploadedFiles.$inferSelect;
export type CustomerNote = typeof schema.customerNotes.$inferSelect;
export type AnalyticsItem = typeof schema.analytics.$inferSelect;

const FALLBACK_FILE_PATH = path.join(process.cwd(), 'db_fallback.json');

// Initialize premium mock data for fallback
const getInitialFallbackData = () => {
  const roleAdminId = 'r-admin';
  const roleTechId = 'r-tech';
  const roleCustomerId = 'r-customer';

  const userAdminId = 'u-admin';
  const userTechId = 'u-tech';
  const userCustomerId = 'u-customer';

  const customerId1 = 'c-1';
  const customerId2 = 'c-2';
  const customerId3 = 'c-3';

  const catLedId = 'cat-led';
  const catOledId = 'cat-oled';
  const catDisplayId = 'cat-display';
  const catPowerId = 'cat-power';

  const datePast = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return d.toISOString();
  };

  const dateFuture = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString();
  };

  const formatDateStr = (date: Date) => date.toISOString().split('T')[0];

  const roles: Role[] = [
    { id: roleAdminId, name: 'admin', createdAt: new Date() },
    { id: roleTechId, name: 'technician', createdAt: new Date() },
    { id: roleCustomerId, name: 'customer', createdAt: new Date() }
  ];

  const users: User[] = [
    { id: userAdminId, name: 'Admin Owner', email: 'admin@dineshelectronics.in', password: '$2a$10$wJtK1p6T/XFhK53m12e52eO5zS7U1G7x3lCeaK4R.PjHqfV.2G/T6', roleId: roleAdminId, isActive: true, createdAt: new Date(datePast(20)), updatedAt: new Date(datePast(20)) }, // Password: Admin@123 hashed
    { id: userTechId, name: 'Dinesh (Senior TV Repair Engineer)', email: 'technician@dineshelectronics.in', password: '$2a$10$wJtK1p6T/XFhK53m12e52eO5zS7U1G7x3lCeaK4R.PjHqfV.2G/T6', roleId: roleTechId, isActive: true, createdAt: new Date(datePast(20)), updatedAt: new Date(datePast(20)) }, // Password: Admin@123 hashed
    { id: userCustomerId, name: 'Amit Sharma', email: 'amit.sharma@gmail.com', password: '$2a$10$wJtK1p6T/XFhK53m12e52eO5zS7U1G7x3lCeaK4R.PjHqfV.2G/T6', roleId: roleCustomerId, isActive: true, createdAt: new Date(datePast(10)), updatedAt: new Date(datePast(10)) } // Password: Admin@123 hashed
  ];

  const serviceCategories: ServiceCategory[] = [
    { id: catLedId, name: 'LED/LCD TV Repair', description: 'Faulty backlights, logic boards, and general display debugging.', basePrice: '1200.00', image: '' },
    { id: catOledId, name: 'OLED/QLED Smart TV Repair', description: 'Premium panel diagnosis and micro-component repairs.', basePrice: '2500.00', image: '' },
    { id: catDisplayId, name: 'Display Panel Replacement', description: 'Cracked, lined, or flickering screen panel bonding.', basePrice: '4500.00', image: '' },
    { id: catPowerId, name: 'Power Board Troubleshooting', description: 'Voltage surges, dead TV, and regulator board fuse refitting.', basePrice: '800.00', image: '' }
  ];

  const customers: Customer[] = [
    { id: customerId1, name: 'Amit Sharma', mobile: '9876543210', alternateMobile: '9876543219', email: 'amit.sharma@gmail.com', address: 'House 123, Sector 14', landmark: 'Opposite Central Park', city: 'Gurugram', pincode: '122001', totalRequests: 2, isVerified: true, userId: userCustomerId, createdAt: new Date(datePast(10)), updatedAt: new Date(datePast(10)) },
    { id: customerId2, name: 'Priya Singh', mobile: '9876543211', alternateMobile: null, email: 'priya.singh@yahoo.com', address: 'Flat 402, Block C, Maple Heights', landmark: 'Near Local Market', city: 'Gurugram', pincode: '122018', totalRequests: 1, isVerified: true, userId: null, createdAt: new Date(datePast(5)), updatedAt: new Date(datePast(5)) },
    { id: customerId3, name: 'Rahul Verma', mobile: '9876543212', alternateMobile: null, email: 'rahul.verma@outlook.com', address: 'Shop 12, Sohna Road', landmark: 'Near Bharat Petrol Pump', city: 'Gurugram', pincode: '122103', totalRequests: 1, isVerified: true, userId: null, createdAt: new Date(datePast(3)), updatedAt: new Date(datePast(3)) }
  ];

  const serviceRequests: ServiceRequest[] = [
    {
      id: 't-1',
      ticketNumber: 'TV-2026-0001',
      customerId: customerId1,
      tvBrand: 'Samsung',
      tvModel: 'UA55AU7700',
      tvSize: '55"',
      tvType: 'LED',
      issueCategoryId: catLedId,
      problemDescription: 'Standby light blinking red, but screen remains black and TV does not turn on.',
      preferredDate: formatDateStr(new Date(datePast(2))),
      preferredTime: '10:00 AM - 01:00 PM',
      urgencyLevel: 'Urgent',
      status: 'VERIFICATION',
      priorityScore: 7,
      createdAt: new Date(datePast(2)),
      updatedAt: new Date(datePast(2))
    },
    {
      id: 't-2',
      ticketNumber: 'TV-2026-0002',
      customerId: customerId2,
      tvBrand: 'LG',
      tvModel: '43LM5600',
      tvSize: '43"',
      tvType: 'LCD',
      issueCategoryId: catDisplayId,
      problemDescription: 'Colored lines running vertically from the top edge after cleaning screen with damp cloth.',
      preferredDate: formatDateStr(new Date(datePast(1))),
      preferredTime: '02:00 PM - 05:00 PM',
      urgencyLevel: 'Normal',
      status: 'APPOINTMENT_SCHEDULED',
      priorityScore: 4,
      createdAt: new Date(datePast(1)),
      updatedAt: new Date(datePast(1))
    },
    {
      id: 't-3',
      ticketNumber: 'TV-2026-0003',
      customerId: customerId3,
      tvBrand: 'Sony',
      tvModel: 'KD-55X74K',
      tvSize: '55"',
      tvType: 'OLED',
      issueCategoryId: catPowerId,
      problemDescription: 'Completely dead. No power LED, no sound. Tested adapter on another socket, still dead.',
      preferredDate: formatDateStr(new Date(datePast(3))),
      preferredTime: '02:00 PM - 05:00 PM',
      urgencyLevel: 'Emergency',
      status: 'REPAIR_COMPLETED',
      priorityScore: 9,
      createdAt: new Date(datePast(5)),
      updatedAt: new Date(datePast(2))
    }
  ];

  const appointments: Appointment[] = [
    {
      id: 'a-2',
      requestId: 't-2',
      technicianId: userTechId,
      visitDate: formatDateStr(new Date(dateFuture(1))),
      visitSlot: '10:00 AM - 01:00 PM',
      status: 'SCHEDULED',
      createdAt: new Date(datePast(1)),
      updatedAt: new Date(datePast(1))
    },
    {
      id: 'a-3',
      requestId: 't-3',
      technicianId: userTechId,
      visitDate: formatDateStr(new Date(datePast(4))),
      visitSlot: '02:00 PM - 05:00 PM',
      status: 'COMPLETED',
      createdAt: new Date(datePast(5)),
      updatedAt: new Date(datePast(4))
    }
  ];

  const jobCards: JobCard[] = [
    {
      id: 'j-3',
      requestId: 't-3',
      ticketNumber: 'TV-2026-0003',
      diagnosisNotes: 'Power regulator IC shorted on power supply board due to lightning surge.',
      partsReplaced: 'Regulator IC, Fuse, 2x Filter Capacitors',
      estimatedCost: '1800.00',
      finalCost: '1800.00',
      warrantyDays: 90,
      technicianSignature: 'Dinesh',
      createdAt: new Date(datePast(4)),
      updatedAt: new Date(datePast(4))
    }
  ];

  const invoices: Invoice[] = [
    {
      id: 'inv-3',
      requestId: 't-3',
      invoiceNumber: 'INV-2026-0003',
      totalAmount: '1800.00',
      taxAmount: '0.00',
      paymentStatus: 'PAID',
      paymentMethod: 'UPI',
      downloadUrl: '/invoices/INV-2026-0003.pdf',
      createdAt: new Date(datePast(4)),
      updatedAt: new Date(datePast(4))
    }
  ];

  const notifications: Notification[] = [
    { id: 'n-1', requestId: 't-1', type: 'WHATSAPP', recipient: '9876543210', message: 'Booking received successfully. Ticket: TV-2026-0001', status: 'SENT', sentAt: new Date(datePast(2)), createdAt: new Date(datePast(2)) },
    { id: 'n-2', requestId: 't-2', type: 'WHATSAPP', recipient: '9876543211', message: 'Technician visit scheduled for tomorrow morning. Dinesh Electronics.', status: 'SENT', sentAt: new Date(datePast(1)), createdAt: new Date(datePast(1)) }
  ];

  const uploadedFiles: UploadedFile[] = [
    { id: 'f-1', requestId: 't-1', fileUrl: 'https://res.cloudinary.com/mock/image/upload/v1/samsung_blinking.jpg', fileType: 'tv_image', createdAt: new Date(datePast(2)) }
  ];

  const customerNotes: CustomerNote[] = [
    { id: 'note-1', requestId: 't-1', authorId: userAdminId, noteText: 'Customer requested technician call 10 mins before arrival.', isInternal: true, createdAt: new Date(datePast(2)) }
  ];

  const analytics: AnalyticsItem[] = [
    { id: 'an-1', metricName: 'daily_revenue', metricValue: '1800.00', recordedDate: formatDateStr(new Date(datePast(4))), createdAt: new Date(datePast(4)) }
  ];

  return { roles, users, serviceCategories, customers, serviceRequests, appointments, jobCards, invoices, notifications, uploadedFiles, customerNotes, analytics };
};

export const readFallbackData = (): ReturnType<typeof getInitialFallbackData> => {
  if (!fs.existsSync(FALLBACK_FILE_PATH)) {
    const initial = getInitialFallbackData();
    fs.writeFileSync(FALLBACK_FILE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial as any;
  }
  try {
    const data = fs.readFileSync(FALLBACK_FILE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    const initial = getInitialFallbackData();
    fs.writeFileSync(FALLBACK_FILE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial as any;
  }
};

export const writeFallbackData = (data: ReturnType<typeof getInitialFallbackData>) => {
  fs.writeFileSync(FALLBACK_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
};

export async function runSafeQuery<T>(postgresQuery: () => Promise<T>, fallbackQuery: () => T): Promise<T> {
  if (!process.env.DATABASE_URL) {
    return fallbackQuery();
  }
  try {
    return await postgresQuery();
  } catch (error) {
    console.warn("PostgreSQL connection failed. Falling back to local JSON database.", error);
    return fallbackQuery();
  }
}

// Unified Database API for Express Backend
export const dbClient = {
  // Roles & Users
  async getRoles(): Promise<Role[]> {
    return runSafeQuery(
      async () => await db.select().from(schema.roles),
      () => readFallbackData().roles
    );
  },

  async getUserByEmail(email: string): Promise<User | null> {
    return runSafeQuery(
      async () => {
        const res = await db.select().from(schema.users).where(eq(schema.users.email, email));
        return res.length > 0 ? res[0] : null;
      },
      () => {
        const user = readFallbackData().users.find(u => u.email === email);
        return user ? (user as User) : null;
      }
    );
  },

  async createUser(userData: any): Promise<User> {
    const newId = crypto.randomUUID ? crypto.randomUUID() : 'u-' + Math.random().toString(36).substring(2, 9);
    return runSafeQuery(
      async () => {
        const res = await db.insert(schema.users).values({
          email: userData.email,
          password: userData.password,
          name: userData.name,
          roleId: userData.roleId,
          isActive: true
        }).returning();
        return res[0];
      },
      () => {
        const data = readFallbackData();
        const newUser: User = {
          id: newId,
          email: userData.email,
          password: userData.password,
          name: userData.name,
          roleId: userData.roleId,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        data.users.push(newUser as any);
        writeFallbackData(data);
        return newUser;
      }
    );
  },

  // Customers
  async getCustomers(): Promise<Customer[]> {
    return runSafeQuery(
      async () => await db.select().from(schema.customers),
      () => readFallbackData().customers as any[]
    );
  },

  async getCustomerById(id: string): Promise<Customer | null> {
    return runSafeQuery(
      async () => {
        const res = await db.select().from(schema.customers).where(eq(schema.customers.id, id));
        return res.length > 0 ? res[0] : null;
      },
      () => {
        const customer = readFallbackData().customers.find(c => c.id === id);
        return customer ? (customer as Customer) : null;
      }
    );
  },

  // Service Requests & Tickets
  async getTickets(): Promise<any[]> {
    return runSafeQuery(
      async () => {
        const requests = await db.select().from(schema.serviceRequests);
        const custs = await db.select().from(schema.customers);
        const categories = await db.select().from(schema.serviceCategories);
        return requests.map(req => ({
          ...req,
          customer: custs.find(c => c.id === req.customerId),
          category: categories.find(c => c.id === req.issueCategoryId)
        }));
      },
      () => {
        const data = readFallbackData();
        return data.serviceRequests.map(req => ({
          ...req,
          customer: data.customers.find(c => c.id === req.customerId),
          category: data.serviceCategories.find(c => c.id === req.issueCategoryId)
        }));
      }
    );
  },

  async getTicketById(idOrTicketNumber: string): Promise<any | null> {
    return runSafeQuery(
      async () => {
        const res = await db.select().from(schema.serviceRequests)
          .where(sql`${schema.serviceRequests.id}::text = ${idOrTicketNumber} or ${schema.serviceRequests.ticketNumber} = ${idOrTicketNumber}`);
        if (res.length === 0) return null;
        
        const req = res[0];
        const customer = await db.select().from(schema.customers).where(eq(schema.customers.id, req.customerId));
        const category = req.issueCategoryId ? await db.select().from(schema.serviceCategories).where(eq(schema.serviceCategories.id, req.issueCategoryId)) : [];
        const files = await db.select().from(schema.uploadedFiles).where(eq(schema.uploadedFiles.requestId, req.id));
        const notes = await db.select().from(schema.customerNotes).where(eq(schema.customerNotes.requestId, req.id));
        const appt = await db.select().from(schema.appointments).where(eq(schema.appointments.requestId, req.id));
        const jc = await db.select().from(schema.jobCards).where(eq(schema.jobCards.requestId, req.id));
        const inv = await db.select().from(schema.invoices).where(eq(schema.invoices.requestId, req.id));

        return {
          ...req,
          customer: customer.length > 0 ? customer[0] : null,
          category: category.length > 0 ? category[0] : null,
          uploadedFiles: files,
          customerNotes: notes,
          appointment: appt.length > 0 ? appt[0] : null,
          jobCard: jc.length > 0 ? jc[0] : null,
          invoice: inv.length > 0 ? inv[0] : null
        };
      },
      () => {
        const data = readFallbackData();
        const req = data.serviceRequests.find(r => r.id === idOrTicketNumber || r.ticketNumber === idOrTicketNumber);
        if (!req) return null;

        return {
          ...req,
          customer: data.customers.find(c => c.id === req.customerId) || null,
          category: data.serviceCategories.find(c => c.id === req.issueCategoryId) || null,
          uploadedFiles: data.uploadedFiles.filter(f => f.requestId === req.id),
          customerNotes: data.customerNotes.filter(n => n.requestId === req.id),
          appointment: data.appointments.find(a => a.requestId === req.id) || null,
          jobCard: data.jobCards.find(j => j.requestId === req.id) || null,
          invoice: data.invoices.find(i => i.requestId === req.id) || null
        };
      }
    );
  },

  async createBooking(bookingData: any): Promise<{ success: boolean; ticketNumber: string; id: string }> {
    const ticketNumber = `TV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const reqId = crypto.randomUUID ? crypto.randomUUID() : 't-' + Math.random().toString(36).substring(2, 9);
    const customerId = crypto.randomUUID ? crypto.randomUUID() : 'c-' + Math.random().toString(36).substring(2, 9);

    return runSafeQuery(
      async () => {
        // Find or create customer
        let customerRes = await db.select().from(schema.customers).where(eq(schema.customers.mobile, bookingData.mobile));
        let custId: string;

        if (customerRes.length === 0) {
          const insertCust = await db.insert(schema.customers).values({
            name: bookingData.name,
            mobile: bookingData.mobile,
            alternateMobile: bookingData.alternateMobile || null,
            email: bookingData.email || null,
            address: bookingData.address,
            landmark: bookingData.landmark || null,
            city: bookingData.city,
            pincode: bookingData.pincode,
            totalRequests: 1,
            isVerified: true
          }).returning();
          custId = insertCust[0].id;
        } else {
          custId = customerRes[0].id;
          await db.update(schema.customers)
            .set({ 
              totalRequests: (customerRes[0].totalRequests || 0) + 1,
              updatedAt: new Date()
            })
            .where(eq(schema.customers.id, custId));
        }

        // Create Service Request
        const categoryRes = await db.select().from(schema.serviceCategories).where(eq(schema.serviceCategories.name, bookingData.issueCategory));
        const issueCategoryId = categoryRes.length > 0 ? categoryRes[0].id : null;

        const insertedReq = await db.insert(schema.serviceRequests).values({
          ticketNumber,
          customerId: custId,
          tvBrand: bookingData.tvBrand,
          tvModel: bookingData.tvModel || null,
          tvSize: bookingData.tvSize,
          tvType: bookingData.tvType,
          issueCategoryId,
          problemDescription: bookingData.problemDescription,
          preferredDate: bookingData.preferredDate,
          preferredTime: bookingData.preferredTime,
          urgencyLevel: bookingData.urgencyLevel || 'Normal',
          status: 'REQUEST_SUBMITTED',
          priorityScore: bookingData.urgencyLevel === 'Emergency' ? 9 : bookingData.urgencyLevel === 'Urgent' ? 7 : 3
        }).returning();

        // Add uploaded files references
        if (bookingData.imageUrls && bookingData.imageUrls.length > 0) {
          for (const url of bookingData.imageUrls) {
            await db.insert(schema.uploadedFiles).values({
              requestId: insertedReq[0].id,
              fileUrl: url,
              fileType: 'tv_image'
            });
          }
        }

        return { success: true, ticketNumber, id: insertedReq[0].id };
      },
      () => {
        const data = readFallbackData();
        let customer = data.customers.find(c => c.mobile === bookingData.mobile);
        let custId: string;

        if (!customer) {
          custId = customerId;
          const newCust: Customer = {
            id: custId,
            name: bookingData.name,
            mobile: bookingData.mobile,
            alternateMobile: bookingData.alternateMobile || null,
            email: bookingData.email || null,
            address: bookingData.address,
            landmark: bookingData.landmark || null,
            city: bookingData.city,
            pincode: bookingData.pincode,
            totalRequests: 1,
            isVerified: true,
            userId: null,
            createdAt: new Date(),
            updatedAt: new Date()
          };
          data.customers.push(newCust as any);
        } else {
          custId = customer.id;
          customer.totalRequests = (customer.totalRequests || 0) + 1;
          customer.updatedAt = new Date().toISOString() as any;
        }

        const category = data.serviceCategories.find(c => c.name === bookingData.issueCategory);
        const issueCategoryId = category ? category.id : null;

        const newRequest: ServiceRequest = {
          id: reqId,
          ticketNumber,
          customerId: custId,
          tvBrand: bookingData.tvBrand,
          tvModel: bookingData.tvModel || null,
          tvSize: bookingData.tvSize,
          tvType: bookingData.tvType,
          issueCategoryId,
          problemDescription: bookingData.problemDescription,
          preferredDate: bookingData.preferredDate,
          preferredTime: bookingData.preferredTime,
          urgencyLevel: bookingData.urgencyLevel || 'Normal',
          status: 'REQUEST_SUBMITTED',
          priorityScore: bookingData.urgencyLevel === 'Emergency' ? 9 : bookingData.urgencyLevel === 'Urgent' ? 7 : 3,
          createdAt: new Date(),
          updatedAt: new Date()
        };

        data.serviceRequests.unshift(newRequest as any);

        if (bookingData.imageUrls && bookingData.imageUrls.length > 0) {
          bookingData.imageUrls.forEach((url: string) => {
            data.uploadedFiles.push({
              id: 'file-' + Math.random().toString(36).substring(2, 9),
              requestId: reqId,
              fileUrl: url,
              fileType: 'tv_image',
              createdAt: new Date()
            } as any);
          });
        }

        writeFallbackData(data);
        return { success: true, ticketNumber, id: reqId };
      }
    );
  },

  async updateTicket(id: string, updateData: Partial<ServiceRequest>): Promise<boolean> {
    return runSafeQuery(
      async () => {
        await db.update(schema.serviceRequests)
          .set({ ...updateData, updatedAt: new Date() })
          .where(eq(schema.serviceRequests.id, id));
        return true;
      },
      () => {
        const data = readFallbackData();
        const index = data.serviceRequests.findIndex(r => r.id === id);
        if (index === -1) return false;

        data.serviceRequests[index] = {
          ...data.serviceRequests[index],
          ...updateData,
          updatedAt: new Date()
        } as any;

        writeFallbackData(data);
        return true;
      }
    );
  },

  // Service Categories
  async getServiceCategories(): Promise<ServiceCategory[]> {
    return runSafeQuery(
      async () => await db.select().from(schema.serviceCategories),
      () => readFallbackData().serviceCategories
    );
  },

  // Appointments
  async getAppointments(): Promise<any[]> {
    return runSafeQuery(
      async () => {
        const appts = await db.select().from(schema.appointments);
        const reqs = await db.select().from(schema.serviceRequests);
        const custs = await db.select().from(schema.customers);
        return appts.map(a => {
          const req = reqs.find(r => r.id === a.requestId);
          return {
            ...a,
            ticket: req,
            customer: req ? custs.find(c => c.id === req.customerId) : null
          };
        });
      },
      () => {
        const data = readFallbackData();
        return data.appointments.map(a => {
          const req = data.serviceRequests.find(r => r.id === a.requestId);
          return {
            ...a,
            ticket: req,
            customer: req ? data.customers.find(c => c.id === req.customerId) : null
          };
        });
      }
    );
  },

  async createAppointment(apptData: any): Promise<Appointment> {
    const newId = crypto.randomUUID ? crypto.randomUUID() : 'appt-' + Math.random().toString(36).substring(2, 9);
    return runSafeQuery(
      async () => {
        const res = await db.insert(schema.appointments).values({
          requestId: apptData.requestId,
          technicianId: apptData.technicianId,
          visitDate: apptData.visitDate,
          visitSlot: apptData.visitSlot,
          status: 'SCHEDULED'
        }).returning();
        return res[0];
      },
      () => {
        const data = readFallbackData();
        const newAppt: Appointment = {
          id: newId,
          requestId: apptData.requestId,
          technicianId: apptData.technicianId,
          visitDate: apptData.visitDate,
          visitSlot: apptData.visitSlot,
          status: 'SCHEDULED',
          createdAt: new Date(),
          updatedAt: new Date()
        };
        data.appointments.push(newAppt as any);
        writeFallbackData(data);
        return newAppt;
      }
    );
  },

  // Job Cards
  async createJobCard(jcData: any): Promise<JobCard> {
    const newId = crypto.randomUUID ? crypto.randomUUID() : 'jc-' + Math.random().toString(36).substring(2, 9);
    return runSafeQuery(
      async () => {
        const res = await db.insert(schema.jobCards).values({
          requestId: jcData.requestId,
          ticketNumber: jcData.ticketNumber,
          diagnosisNotes: jcData.diagnosisNotes,
          partsReplaced: jcData.partsReplaced,
          estimatedCost: jcData.estimatedCost,
          finalCost: jcData.finalCost,
          warrantyDays: jcData.warrantyDays,
          technicianSignature: jcData.technicianSignature
        }).returning();
        return res[0];
      },
      () => {
        const data = readFallbackData();
        const newJc: JobCard = {
          id: newId,
          requestId: jcData.requestId,
          ticketNumber: jcData.ticketNumber,
          diagnosisNotes: jcData.diagnosisNotes,
          partsReplaced: jcData.partsReplaced,
          estimatedCost: jcData.estimatedCost,
          finalCost: jcData.finalCost,
          warrantyDays: jcData.warrantyDays,
          technicianSignature: jcData.technicianSignature,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        data.jobCards.push(newJc as any);
        writeFallbackData(data);
        return newJc;
      }
    );
  },

  // Invoices
  async createInvoice(invData: any): Promise<Invoice> {
    const newId = crypto.randomUUID ? crypto.randomUUID() : 'inv-' + Math.random().toString(36).substring(2, 9);
    const invoiceNumber = `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    return runSafeQuery(
      async () => {
        const res = await db.insert(schema.invoices).values({
          requestId: invData.requestId,
          invoiceNumber,
          totalAmount: invData.totalAmount,
          taxAmount: invData.taxAmount || '0.00',
          paymentStatus: invData.paymentStatus || 'PENDING',
          paymentMethod: invData.paymentMethod || null,
          downloadUrl: `/invoices/${invoiceNumber}.pdf`
        }).returning();
        return res[0];
      },
      () => {
        const data = readFallbackData();
        const newInv: Invoice = {
          id: newId,
          requestId: invData.requestId,
          invoiceNumber,
          totalAmount: invData.totalAmount,
          taxAmount: invData.taxAmount || '0.00',
          paymentStatus: invData.paymentStatus || 'PENDING',
          paymentMethod: invData.paymentMethod || null,
          downloadUrl: `/invoices/${invoiceNumber}.pdf`,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        data.invoices.push(newInv as any);
        writeFallbackData(data);
        return newInv;
      }
    );
  },

  // Notifications Logger
  async createNotification(notifData: any): Promise<Notification> {
    const newId = crypto.randomUUID ? crypto.randomUUID() : 'n-' + Math.random().toString(36).substring(2, 9);
    return runSafeQuery(
      async () => {
        const res = await db.insert(schema.notifications).values({
          requestId: notifData.requestId || null,
          type: notifData.type,
          recipient: notifData.recipient,
          message: notifData.message,
          status: 'SENT',
          sentAt: new Date()
        }).returning();
        return res[0];
      },
      () => {
        const data = readFallbackData();
        const newNotif: Notification = {
          id: newId,
          requestId: notifData.requestId || null,
          type: notifData.type,
          recipient: notifData.recipient,
          message: notifData.message,
          status: 'SENT',
          sentAt: new Date(),
          createdAt: new Date()
        };
        data.notifications.push(newNotif as any);
        writeFallbackData(data);
        return newNotif;
      }
    );
  },

  // Analytics Metrics
  async getDashboardAnalytics() {
    const tickets = await this.getTickets();
    const activeRequests = tickets.filter(t => t.status !== 'REPAIR_COMPLETED' && t.status !== 'CLOSED' && t.status !== 'CANCELLED');
    const completedRequests = tickets.filter(t => t.status === 'REPAIR_COMPLETED' || t.status === 'CLOSED');
    
    // Sum invoice paid amounts
    const invoicesList = await runSafeQuery(
      async () => await db.select().from(schema.invoices),
      () => readFallbackData().invoices
    );
    const paidInvoices = invoicesList.filter(i => i.paymentStatus === 'PAID');
    const totalRevenue = paidInvoices.reduce((sum, inv) => sum + parseFloat(inv.totalAmount), 0);

    const appointmentsList = await runSafeQuery(
      async () => await db.select().from(schema.appointments),
      () => readFallbackData().appointments
    );
    
    return {
      revenue: totalRevenue,
      requestsCount: tickets.length,
      activeRepairs: activeRequests.length,
      completedRepairs: completedRequests.length,
      appointmentsCount: appointmentsList.length,
      tickets: tickets.slice(0, 10)
    };
  }
};
