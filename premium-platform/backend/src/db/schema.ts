import { pgTable, uuid, varchar, text, timestamp, boolean, integer, date, decimal } from "drizzle-orm/pg-core";

// 1. Roles Table
export const roles = pgTable("roles", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 50 }).notNull().unique(), // 'admin', 'technician', 'customer'
  createdAt: timestamp("created_at").defaultNow()
});

// 2. Users Table (Staff & Customers accounts)
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  roleId: uuid("role_id").references(() => roles.id).notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

// 3. Customers Directory Table
export const customers = pgTable("customers", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 100 }).notNull(),
  mobile: varchar("mobile", { length: 15 }).notNull().unique(),
  alternateMobile: varchar("alternate_mobile", { length: 15 }),
  email: varchar("email", { length: 255 }),
  address: text("address").notNull(),
  landmark: varchar("landmark", { length: 255 }),
  city: varchar("city", { length: 100 }).notNull(),
  pincode: varchar("pincode", { length: 10 }).notNull(),
  totalRequests: integer("total_requests").default(0),
  isVerified: boolean("is_verified").default(false),
  userId: uuid("user_id").references(() => users.id), // Nullable link if they register
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

// 4. Service Categories metadata table
export const serviceCategories = pgTable("service_categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 100 }).notNull().unique(), // 'LED TV Repair', 'LCD TV Repair' etc
  description: text("description"),
  basePrice: decimal("base_price", { precision: 10, scale: 2 }).notNull(),
  image: varchar("image", { length: 255 })
});

// 5. Service Requests (Main Work Order Tickets Table)
export const serviceRequests = pgTable("service_requests", {
  id: uuid("id").primaryKey().defaultRandom(),
  ticketNumber: varchar("ticket_number", { length: 50 }).notNull().unique(), // Format: TV-2026-0001
  customerId: uuid("customer_id").references(() => customers.id).notNull(),
  tvBrand: varchar("tv_brand", { length: 100 }).notNull(),
  tvModel: varchar("tv_model", { length: 100 }),
  tvSize: varchar("tv_size", { length: 50 }).notNull(),
  tvType: varchar("tv_type", { length: 50 }).notNull(), // 'LED', 'LCD', 'OLED', 'QLED', 'Plasma', 'Smart'
  issueCategoryId: uuid("issue_category_id").references(() => serviceCategories.id),
  problemDescription: text("problem_description").notNull(),
  preferredDate: date("preferred_date").notNull(),
  preferredTime: varchar("preferred_time", { length: 50 }).notNull(),
  urgencyLevel: varchar("urgency_level", { length: 50 }).default('Normal'), // 'Normal', 'Urgent', 'Emergency'
  status: varchar("status", { length: 50 }).default('REQUEST_SUBMITTED'), // 'REQUEST_SUBMITTED' -> 'VERIFICATION' -> 'CONTACTED' -> 'APPOINTMENT_SCHEDULED' -> 'VISIT_STARTED' -> 'DIAGNOSIS' -> 'COST_ESTIMATE' -> 'CUSTOMER_APPROVED' -> 'REPAIR_IN_PROGRESS' -> 'PARTS_ORDERED' -> 'TESTING' -> 'REPAIR_COMPLETED' -> 'INVOICE_GENERATED' -> 'FEEDBACK_COLLECTED' -> 'CLOSED'
  priorityScore: integer("priority_score").default(3), // Auto-computed based on parameters
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

// 6. Appointments Schedule Table
export const appointments = pgTable("appointments", {
  id: uuid("id").primaryKey().defaultRandom(),
  requestId: uuid("request_id").references(() => serviceRequests.id).notNull(),
  technicianId: uuid("technician_id").references(() => users.id).notNull(),
  visitDate: date("visit_date").notNull(),
  visitSlot: varchar("visit_slot", { length: 50 }).notNull(),
  status: varchar("status", { length: 50 }).default('SCHEDULED'), // 'SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

// 7. Job Cards (Engineering log)
export const jobCards = pgTable("job_cards", {
  id: uuid("id").primaryKey().defaultRandom(),
  requestId: uuid("request_id").references(() => serviceRequests.id).notNull(),
  ticketNumber: varchar("ticket_number", { length: 50 }).notNull(),
  diagnosisNotes: text("diagnosis_notes"),
  partsReplaced: text("parts_replaced"),
  estimatedCost: decimal("estimated_cost", { precision: 10, scale: 2 }),
  finalCost: decimal("final_cost", { precision: 10, scale: 2 }),
  warrantyDays: integer("warranty_days").default(30),
  technicianSignature: text("technician_signature"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

// 8. Invoices Table
export const invoices = pgTable("invoices", {
  id: uuid("id").primaryKey().defaultRandom(),
  requestId: uuid("request_id").references(() => serviceRequests.id).notNull(),
  invoiceNumber: varchar("invoice_number", { length: 50 }).notNull().unique(), // Format: INV-2026-0001
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  taxAmount: decimal("tax_amount", { precision: 10, scale: 2 }).default('0.00'),
  paymentStatus: varchar("payment_status", { length: 50 }).default('PENDING'), // 'PENDING', 'PAID', 'CANCELLED'
  paymentMethod: varchar("payment_method", { length: 50 }), // 'CASH', 'UPI', 'CARD', 'NET_BANKING'
  downloadUrl: varchar("download_url", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

// 9. Notifications Log Table
export const notifications = pgTable("notifications", {
  id: uuid("id").primaryKey().defaultRandom(),
  requestId: uuid("request_id").references(() => serviceRequests.id),
  type: varchar("type", { length: 50 }).notNull(), // 'WHATSAPP', 'SMS', 'EMAIL'
  recipient: varchar("recipient", { length: 100 }).notNull(),
  message: text("message").notNull(),
  status: varchar("status", { length: 50 }).default('PENDING'), // 'PENDING', 'SENT', 'FAILED'
  sentAt: timestamp("sent_at"),
  createdAt: timestamp("created_at").defaultNow()
});

// 10. Uploaded Files (Cloudinary references)
export const uploadedFiles = pgTable("uploaded_files", {
  id: uuid("id").primaryKey().defaultRandom(),
  requestId: uuid("request_id").references(() => serviceRequests.id).notNull(),
  fileUrl: varchar("file_url", { length: 255 }).notNull(),
  fileType: varchar("file_type", { length: 50 }).notNull(), // 'tv_image', 'damage_image', 'job_card_pdf' etc
  createdAt: timestamp("created_at").defaultNow()
});

// 11. Customer Notes Table (technician/admin private logs)
export const customerNotes = pgTable("customer_notes", {
  id: uuid("id").primaryKey().defaultRandom(),
  requestId: uuid("request_id").references(() => serviceRequests.id).notNull(),
  authorId: uuid("author_id").references(() => users.id).notNull(),
  noteText: text("note_text").notNull(),
  isInternal: boolean("is_internal").default(true),
  createdAt: timestamp("created_at").defaultNow()
});

// 12. Analytics snapshots table
export const analytics = pgTable("analytics", {
  id: uuid("id").primaryKey().defaultRandom(),
  metricName: varchar("metric_name", { length: 100 }).notNull(), // 'daily_revenue', 'brand_share'
  metricValue: decimal("metric_value", { precision: 12, scale: 2 }).notNull(),
  recordedDate: date("recorded_date").notNull(),
  createdAt: timestamp("created_at").defaultNow()
});
