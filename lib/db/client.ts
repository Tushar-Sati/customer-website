import { supabaseAdmin } from '../supabase';

// --- MAPPING HELPERS ---
function mapRequestToCamelCase(req: any): any {
  if (!req) return null;
  return {
    id: req.id,
    ticketNumber: req.ticket_id,
    customerId: req.customer_id,
    tvBrand: req.tv_brand,
    tvModel: req.tv_model,
    tvType: req.tv_type,
    tvSize: req.tv_size,
    issueCategory: req.issue_category,
    issueDescription: req.issue_description,
    urgencyLevel: req.urgency,
    status: req.status,
    visitDate: req.visit_date,
    visitSlot: req.visit_time,
    statusNotes: req.status_notes,
    diagnosisNotes: req.diagnosis_notes,
    partsRequired: req.parts_required,
    estimatedCost: req.estimated_cost,
    finalCost: req.final_cost,
    warrantyDays: req.warranty_days,
    internalNotes: req.internal_notes,
    priorityScore: req.priority_score,
    source: req.source,
    createdAt: req.created_at,
    updatedAt: req.updated_at,
    customer: req.customers ? mapCustomerToCamelCase(req.customers) : undefined
  };
}

function mapCustomerToCamelCase(cust: any): any {
  if (!cust) return null;
  return {
    id: cust.id,
    name: cust.name,
    mobile: cust.phone,
    alternateMobile: cust.alternate_phone,
    email: cust.email,
    address: cust.address,
    city: cust.city,
    pincode: cust.pincode,
    createdAt: cust.created_at,
    updatedAt: cust.updated_at
  };
}

function mapRequestToSnakeCase(req: any): any {
  if (!req) return null;
  const data: any = {};
  if (req.ticketNumber !== undefined) data.ticket_id = req.ticketNumber;
  if (req.customerId !== undefined) data.customer_id = req.customerId;
  if (req.tvBrand !== undefined) data.tv_brand = req.tvBrand;
  if (req.tvModel !== undefined) data.tv_model = req.tvModel;
  if (req.tvType !== undefined) data.tv_type = req.tvType;
  if (req.tvSize !== undefined) data.tv_size = req.tvSize;
  if (req.issueCategory !== undefined) data.issue_category = req.issueCategory;
  data.issue_description = req.issueDescription || req.issueCategory || 'No description provided';
  if (req.urgencyLevel !== undefined) data.urgency = req.urgencyLevel;
  if (req.status !== undefined) data.status = req.status;
  if (req.visitDate !== undefined) data.visit_date = req.visitDate || null;
  if (req.visitSlot !== undefined) data.visit_time = req.visitSlot || null;
  if (req.statusNotes !== undefined) data.status_notes = req.statusNotes;
  if (req.diagnosisNotes !== undefined) data.diagnosis_notes = req.diagnosisNotes;
  if (req.partsRequired !== undefined) data.parts_required = req.partsRequired;
  if (req.estimatedCost !== undefined) data.estimated_cost = req.estimatedCost || null;
  if (req.finalCost !== undefined) data.final_cost = req.finalCost || null;
  if (req.warrantyDays !== undefined) data.warranty_days = req.warrantyDays;
  if (req.internalNotes !== undefined) data.internal_notes = req.internalNotes;
  if (req.priorityScore !== undefined) data.priority_score = req.priorityScore;
  if (req.source !== undefined) data.source = req.source;
  return data;
}

function mapCustomerToSnakeCase(cust: any): any {
  if (!cust) return null;
  return {
    name: cust.name,
    phone: cust.mobile,
    alternate_phone: cust.alternateMobile || null,
    email: cust.email || null,
    address: cust.address || null,
    city: cust.city || null,
    pincode: cust.pincode || null
  };
}

export const dbClient = {
  // --- TICKETS / SERVICE REQUESTS ---
  async getTickets(): Promise<any[]> {
    // Fetch service_requests and customers separately to avoid PostgREST join issues
    const { data: requests, error } = await supabaseAdmin
      .from('service_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error("Error fetching tickets from Supabase:", error);
      return [];
    }
    if (!requests || requests.length === 0) return [];

    // Fetch all customers and merge
    const customerIds = Array.from(new Set(requests.map((r: any) => r.customer_id).filter(Boolean)));
    const { data: customers } = await supabaseAdmin
      .from('customers')
      .select('*')
      .in('id', customerIds);

    const customerMap: Record<string, any> = {};
    (customers || []).forEach((c: any) => { customerMap[c.id] = c; });

    return requests.map((req: any) => mapRequestToCamelCase({ ...req, customers: customerMap[req.customer_id] || null }));
  },

  async getTicketById(idOrTicketNumber: string): Promise<any | null> {
    // Build base query without joins
    let baseQuery = supabaseAdmin.from('service_requests').select('*');

    if (idOrTicketNumber.includes('-')) {
      if (idOrTicketNumber.startsWith('TV-')) {
        baseQuery = baseQuery.eq('ticket_id', idOrTicketNumber);
      } else {
        baseQuery = baseQuery.eq('id', idOrTicketNumber);
      }
    } else {
      baseQuery = baseQuery.eq('id', idOrTicketNumber);
    }

    const { data: reqData, error } = await baseQuery;
    if (error) {
      console.error("Error fetching ticket by ID:", error);
      return null;
    }
    if (!reqData || reqData.length === 0) return null;

    const rawReq = reqData[0];

    // Fetch related data separately
    const [custRes, imgsRes, statusRes] = await Promise.all([
      rawReq.customer_id
        ? supabaseAdmin.from('customers').select('*').eq('id', rawReq.customer_id)
        : Promise.resolve({ data: [] }),
      supabaseAdmin.from('uploaded_images').select('*').eq('request_id', rawReq.id),
      supabaseAdmin.from('status_updates').select('*').eq('request_id', rawReq.id)
    ]);

    const ticket = mapRequestToCamelCase({
      ...rawReq,
      customers: custRes.data?.[0] || null
    });

    if (ticket && imgsRes.data) {
      ticket.imageUrls = imgsRes.data.map((img: any) => img.image_url);
    }
    if (ticket && statusRes.data) {
      ticket.statusUpdates = statusRes.data.map((su: any) => ({
        id: su.id,
        status: su.status,
        note: su.note,
        createdAt: su.created_at
      })).sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return ticket;
  },

  async createBooking(bookingData: any): Promise<{ success: boolean; ticketNumber: string }> {
    try {
      // 1. Find or create customer
      const { data: customerData, error: custFetchError } = await supabaseAdmin
        .from('customers')
        .select('*')
        .eq('phone', bookingData.mobile);

      if (custFetchError) throw custFetchError;

      let customerId: string;
      if (customerData && customerData.length > 0) {
        // Customer exists — reuse their ID
        customerId = customerData[0].id;
      } else {
        const newCust = mapCustomerToSnakeCase(bookingData);
        const { data: newCustomer, error: custInsertError } = await supabaseAdmin
          .from('customers')
          .insert([newCust])
          .select();
        if (custInsertError) throw custInsertError;
        customerId = newCustomer![0].id;
      }

      // 2. Generate ticket_id deterministically in app code
      //    Format: TV-YYYY-XXXXX (5-digit random suffix from timestamp + random)
      const year = new Date().getFullYear();
      const randomPart = Math.floor(10000 + Math.random() * 90000); // always 5 digits
      const generatedTicketId = `TV-${year}-${randomPart}`;

      // 3. Build insert payload explicitly — never rely on conditional mapping for ticket_id
      const snakeData = mapRequestToSnakeCase({
        ...bookingData,
        ticketNumber: generatedTicketId,
        visitDate: bookingData.visitDate || null,
        visitSlot: bookingData.visitSlot || null,
        customerId,
        status: 'PENDING_REVIEW',
        priorityScore: bookingData.urgencyLevel === 'Emergency' ? 9 : bookingData.urgencyLevel === 'Urgent' ? 7 : 3,
        source: 'website'
      });

      // Force ticket_id to always be present (guards against any mapping edge-cases)
      const newRequest = {
        ...snakeData,
        ticket_id: generatedTicketId,
        customer_id: customerId,
        issue_description: bookingData.issueDescription || bookingData.issueCategory || 'No description provided',
        tv_brand: bookingData.tvBrand || bookingData.brand || 'Unknown',
        status: 'PENDING_REVIEW',
        source: 'website',
      };

      const { data: newReq, error: reqInsertError } = await supabaseAdmin
        .from('service_requests')
        .insert([newRequest])
        .select();
      if (reqInsertError) throw reqInsertError;

      const requestId = newReq![0].id;
      const ticketNumber = newReq![0].ticket_id || generatedTicketId;

      // 4. Create initial status update
      const { error: statusInsertError } = await supabaseAdmin
        .from('status_updates')
        .insert([
          {
            request_id: requestId,
            status: 'PENDING_REVIEW',
            note: 'Service request created via online booking form.'
          }
        ]);
      if (statusInsertError) throw statusInsertError;

      // 5. Insert image urls if present
      if (bookingData.imageUrls && bookingData.imageUrls.length > 0) {
        const imagesToInsert = bookingData.imageUrls.map((url: string) => ({
          request_id: requestId,
          image_url: url
        }));
        const { error: imgInsertError } = await supabaseAdmin
          .from('uploaded_images')
          .insert(imagesToInsert);
        if (imgInsertError) throw imgInsertError;
      }

      return { success: true, ticketNumber };
    } catch (e) {
      console.error("Booking transaction failed in Supabase:", e);
      throw e;
    }
  },

  async updateTicket(id: string, updateData: Partial<any>): Promise<boolean> {
    const snakeData = mapRequestToSnakeCase(updateData);
    
    // Filter undefined properties
    const cleanData = Object.fromEntries(
      Object.entries(snakeData).filter(([_, v]) => v !== undefined)
    );

    const { error } = await supabaseAdmin
      .from('service_requests')
      .update(cleanData)
      .eq('id', id);

    if (error) {
      console.error("Error updating ticket in Supabase:", error);
      return false;
    }

    // Add status history entry if status changes
    if (updateData.status) {
      await supabaseAdmin
        .from('status_updates')
        .insert([
          {
            request_id: id,
            status: updateData.status,
            note: updateData.statusNotes || 'Status updated.'
          }
        ]);
    }

    return true;
  },

  // --- CUSTOMERS ---
  async getCustomers(): Promise<any[]> {
    // Fetch customers with their request count using a join
    // Fetch customers and request counts separately to avoid PostgREST join issues
    const { data: custsData, error } = await supabaseAdmin
      .from('customers')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error("Error fetching customers from Supabase:", error);
      return [];
    }
    if (!custsData || custsData.length === 0) return [];

    // Get request counts per customer
    const { data: reqCounts } = await supabaseAdmin
      .from('service_requests')
      .select('customer_id');
    const countMap: Record<string, number> = {};
    (reqCounts || []).forEach((r: any) => {
      countMap[r.customer_id] = (countMap[r.customer_id] || 0) + 1;
    });

    return custsData.map((cust: any) => ({
      ...mapCustomerToCamelCase(cust),
      totalRequests: countMap[cust.id] || 0,
      isVerified: true,
    }));
  },

  // --- KPI / DASHBOARD STATS ---
  async getDashboardStats() {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayStr = today.toISOString().split('T')[0];

      // Total requests count
      const { count: totalRequests } = await supabaseAdmin
        .from('service_requests')
        .select('*', { count: 'exact', head: true });

      // Total customers count
      const { count: totalCustomers } = await supabaseAdmin
        .from('customers')
        .select('*', { count: 'exact', head: true });

      // New requests today
      const { count: newToday } = await supabaseAdmin
        .from('service_requests')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', today.toISOString());

      // Active repairs (everything except REPAIR_COMPLETED and CANCELLED)
      const { count: activeRepairs } = await supabaseAdmin
        .from('service_requests')
        .select('*', { count: 'exact', head: true })
        .not('status', 'in', '("REPAIR_COMPLETED","CANCELLED")');

      // Urgent active repairs
      const { count: urgentActive } = await supabaseAdmin
        .from('service_requests')
        .select('*', { count: 'exact', head: true })
        .not('status', 'in', '("REPAIR_COMPLETED","CANCELLED")')
        .eq('urgency', 'Urgent');

      // Today's appointments (visit_date = todayStr)
      const { count: appointmentsToday } = await supabaseAdmin
        .from('service_requests')
        .select('*', { count: 'exact', head: true })
        .eq('visit_date', todayStr);

      // Monthly revenue
      const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      const { data: completedTickets } = await supabaseAdmin
        .from('service_requests')
        .select('final_cost')
        .eq('status', 'REPAIR_COMPLETED')
        .gte('updated_at', startOfMonth.toISOString());

      const monthlyRevenue = (completedTickets || [])
        .reduce((sum: number, t: any) => sum + parseFloat(t.final_cost || 0), 0);

      // Pipeline counts (matching Kanban columns)
      const statuses = ['PENDING_REVIEW', 'VERIFIED', 'APPOINTMENT_SCHEDULED', 'IN_PROGRESS', 'REPAIR_COMPLETED', 'CANCELLED'];
      const pipelineCounts: Record<string, number> = {};
      for (const st of statuses) {
        const { count } = await supabaseAdmin
          .from('service_requests')
          .select('*', { count: 'exact', head: true })
          .eq('status', st);
        pipelineCounts[st] = count || 0;
      }

      // Fetch latest 10 tickets (separate queries to avoid PostgREST join issues)
      const { data: latestReqs } = await supabaseAdmin
        .from('service_requests')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      const latestCustomerIds = Array.from(new Set((latestReqs || []).map((r: any) => r.customer_id).filter(Boolean)));
      const { data: latestCustomers } = latestCustomerIds.length > 0
        ? await supabaseAdmin.from('customers').select('*').in('id', latestCustomerIds)
        : { data: [] };
      const latestCustomerMap: Record<string, any> = {};
      (latestCustomers || []).forEach((c: any) => { latestCustomerMap[c.id] = c; });

      const tickets = (latestReqs || []).map((r: any) => mapRequestToCamelCase({ ...r, customers: latestCustomerMap[r.customer_id] || null }));

      return {
        newToday: newToday || 0,
        activeRepairs: activeRepairs || 0,
        urgentActive: urgentActive || 0,
        monthlyRevenue: monthlyRevenue || 0,
        appointmentsToday: appointmentsToday || 0,
        totalCustomers: totalCustomers || 0,
        totalRequests: totalRequests || 0,
        pipelineCounts,
        tickets
      };
    } catch (e) {
      console.error("Error aggregating dashboard stats from Supabase:", e);
      throw e;
    }
  }
};
