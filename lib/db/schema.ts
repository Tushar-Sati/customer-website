import { pgTable, uuid, varchar, text, timestamp, boolean, integer, date, decimal } from "drizzle-orm/pg-core";

export const customers = pgTable("customers", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 100 }).notNull(),
  mobile: varchar("mobile", { length: 15 }).notNull().unique(),
  email: varchar("email", { length: 255 }),
  address: text("address"),
  landmark: varchar("landmark", { length: 255 }),
  city: varchar("city", { length: 100 }),
  pincode: varchar("pincode", { length: 10 }),
  otp: varchar("otp", { length: 6 }),
  otpExpiresAt: timestamp("otp_expires_at"),
  isVerified: boolean("is_verified").default(false),
  totalRequests: integer("total_requests").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

export const serviceRequests = pgTable("service_requests", {
  id: uuid("id").primaryKey().defaultRandom(),
  ticketNumber: varchar("ticket_number", { length: 20 }).notNull().unique(),
  customerId: uuid("customer_id").references(() => customers.id),
  tvBrand: varchar("tv_brand", { length: 100 }).notNull(),
  tvModel: varchar("tv_model", { length: 100 }),
  tvSize: varchar("tv_size", { length: 20 }),
  tvType: varchar("tv_type", { length: 50 }),
  issueCategory: varchar("issue_category", { length: 100 }).notNull(),
  issueDescription: text("issue_description").notNull(),
  imageUrls: text("image_urls").array(),
  preferredDate: date("preferred_date").notNull(),
  preferredSlot: varchar("preferred_slot", { length: 50 }).notNull(),
  urgencyLevel: varchar("urgency_level", { length: 20 }).default('Normal'),
  address: text("address").notNull(),
  landmark: varchar("landmark", { length: 255 }),
  city: varchar("city", { length: 100 }).notNull(),
  pincode: varchar("pincode", { length: 10 }).notNull(),
  status: varchar("status", { length: 50 }).default('PENDING_REVIEW'),
  statusNotes: text("status_notes"),
  assignedDate: date("assigned_date"),
  visitDate: date("visit_date"),
  visitSlot: varchar("visit_slot", { length: 50 }),
  diagnosisNotes: text("diagnosis_notes"),
  partsRequired: text("parts_required"),
  partsOrderedAt: timestamp("parts_ordered_at"),
  partsReceivedAt: timestamp("parts_received_at"),
  estimatedCost: decimal("estimated_cost", { precision: 10, scale: 2 }),
  finalCost: decimal("final_cost", { precision: 10, scale: 2 }),
  warrantyDays: integer("warranty_days").default(30),
  internalNotes: text("internal_notes"),
  priorityScore: integer("priority_score").default(0),
  source: varchar("source", { length: 50 }).default('website'),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

export const inventory = pgTable("inventory", {
  id: uuid("id").primaryKey().defaultRandom(),
  partName: varchar("part_name", { length: 100 }).notNull(),
  partNumber: varchar("part_number", { length: 50 }).notNull().unique(),
  brand: varchar("brand", { length: 100 }).notNull(),
  quantity: integer("quantity").default(0).notNull(),
  minQuantity: integer("min_quantity").default(5).notNull(),
  cost: decimal("cost", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

export const notifications = pgTable("notifications", {
  id: uuid("id").primaryKey().defaultRandom(),
  serviceRequestId: uuid("service_request_id").references(() => serviceRequests.id),
  type: varchar("type", { length: 50 }).notNull(), // 'whatsapp', 'sms', 'email'
  recipient: varchar("recipient", { length: 100 }).notNull(),
  message: text("message").notNull(),
  status: varchar("status", { length: 50 }).default('PENDING'), // 'PENDING', 'SENT', 'FAILED'
  error: text("error"),
  sentAt: timestamp("sent_at"),
  createdAt: timestamp("created_at").defaultNow()
});

