import { db } from './index';
import * as schema from './schema';
import bcrypt from 'bcryptjs';

async function main() {
  console.log("Seeding Dinesh Electronics Premium database started...");

  // Delete existing records in reference order
  console.log("Clearing existing tables...");
  await db.delete(schema.customerNotes);
  await db.delete(schema.uploadedFiles);
  await db.delete(schema.notifications);
  await db.delete(schema.invoices);
  await db.delete(schema.jobCards);
  await db.delete(schema.appointments);
  await db.delete(schema.serviceRequests);
  await db.delete(schema.customers);
  await db.delete(schema.users);
  await db.delete(schema.roles);
  await db.delete(schema.serviceCategories);
  await db.delete(schema.analytics);
  console.log("Existing tables cleared.");

  // Helper date utility
  const datePast = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return d;
  };

  const dateFuture = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d;
  };

  const formatDateStr = (date: Date) => date.toISOString().split('T')[0];

  // 1. Seed Roles
  console.log("Seeding roles...");
  const roleAdminId = '8f3a388f-16e6-424a-9b16-cdbe50f00f01';
  const roleTechId = '8f3a388f-16e6-424a-9b16-cdbe50f00f02';
  const roleCustomerId = '8f3a388f-16e6-424a-9b16-cdbe50f00f03';

  await db.insert(schema.roles).values([
    { id: roleAdminId, name: 'admin', createdAt: new Date() },
    { id: roleTechId, name: 'technician', createdAt: new Date() },
    { id: roleCustomerId, name: 'customer', createdAt: new Date() }
  ]);

  // 2. Seed Users
  console.log("Seeding users...");
  const userAdminId = '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb01';
  const userTechId = '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb02';
  const userCustomerId = '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb03';

  // Hashed version of Admin@123
  const hashedPassword = await bcrypt.hash('Admin@123', 10);

  await db.insert(schema.users).values([
    { id: userAdminId, name: 'Admin Owner', email: 'admin@dineshelectronics.in', password: hashedPassword, roleId: roleAdminId, isActive: true, createdAt: datePast(20), updatedAt: datePast(20) },
    { id: userTechId, name: 'Dinesh (Senior TV Repair Engineer)', email: 'technician@dineshelectronics.in', password: hashedPassword, roleId: roleTechId, isActive: true, createdAt: datePast(20), updatedAt: datePast(20) },
    { id: userCustomerId, name: 'Amit Sharma', email: 'amit.sharma@gmail.com', password: hashedPassword, roleId: roleCustomerId, isActive: true, createdAt: datePast(10), updatedAt: datePast(10) }
  ]);

  // 3. Seed Service Categories
  console.log("Seeding service categories...");
  const catLedId = 'c0a80101-0000-0000-0000-000000000001';
  const catOledId = 'c0a80101-0000-0000-0000-000000000002';
  const catDisplayId = 'c0a80101-0000-0000-0000-000000000003';
  const catPowerId = 'c0a80101-0000-0000-0000-000000000004';

  await db.insert(schema.serviceCategories).values([
    { id: catLedId, name: 'LED/LCD TV Repair', description: 'Faulty backlights, logic boards, and general display debugging.', basePrice: '1200.00', image: '' },
    { id: catOledId, name: 'OLED/QLED Smart TV Repair', description: 'Premium panel diagnosis and micro-component repairs.', basePrice: '2500.00', image: '' },
    { id: catDisplayId, name: 'Display Panel Replacement', description: 'Cracked, lined, or flickering screen panel bonding.', basePrice: '4500.00', image: '' },
    { id: catPowerId, name: 'Power Board Troubleshooting', description: 'Voltage surges, dead TV, and regulator board fuse refitting.', basePrice: '800.00', image: '' }
  ]);

  // 4. Seed Customers
  console.log("Seeding customers...");
  const customerId1 = 'a0a80101-0000-0000-0000-000000000001';
  const customerId2 = 'a0a80101-0000-0000-0000-000000000002';
  const customerId3 = 'a0a80101-0000-0000-0000-000000000003';

  await db.insert(schema.customers).values([
    { id: customerId1, name: 'Amit Sharma', mobile: '9876543210', alternateMobile: '9876543219', email: 'amit.sharma@gmail.com', address: 'House 123, Sector 14', landmark: 'Opposite Central Park', city: 'Gurugram', pincode: '122001', totalRequests: 2, isVerified: true, userId: userCustomerId, createdAt: datePast(10), updatedAt: datePast(10) },
    { id: customerId2, name: 'Priya Singh', mobile: '9876543211', alternateMobile: null, email: 'priya.singh@yahoo.com', address: 'Flat 402, Block C, Maple Heights', landmark: 'Near Local Market', city: 'Gurugram', pincode: '122018', totalRequests: 1, isVerified: true, userId: null, createdAt: datePast(5), updatedAt: datePast(5) },
    { id: customerId3, name: 'Rahul Verma', mobile: '9876543212', alternateMobile: null, email: 'rahul.verma@outlook.com', address: 'Shop 12, Sohna Road', landmark: 'Near Bharat Petrol Pump', city: 'Gurugram', pincode: '122103', totalRequests: 1, isVerified: true, userId: null, createdAt: datePast(3), updatedAt: datePast(3) }
  ]);

  // 5. Seed Service Requests
  console.log("Seeding service requests...");
  const reqId1 = 'd0a80101-0000-0000-0000-000000000001';
  const reqId2 = 'd0a80101-0000-0000-0000-000000000002';
  const reqId3 = 'd0a80101-0000-0000-0000-000000000003';

  await db.insert(schema.serviceRequests).values([
    {
      id: reqId1,
      ticketNumber: 'TV-2026-0001',
      customerId: customerId1,
      tvBrand: 'Samsung',
      tvModel: 'UA55AU7700',
      tvSize: '55"',
      tvType: 'LED',
      issueCategoryId: catLedId,
      problemDescription: 'Standby light blinking red, but screen remains black and TV does not turn on.',
      preferredDate: formatDateStr(datePast(2)),
      preferredTime: '10:00 AM - 01:00 PM',
      urgencyLevel: 'Urgent',
      status: 'VERIFICATION',
      priorityScore: 7,
      createdAt: datePast(2),
      updatedAt: datePast(2)
    },
    {
      id: reqId2,
      ticketNumber: 'TV-2026-0002',
      customerId: customerId2,
      tvBrand: 'LG',
      tvModel: '43LM5600',
      tvSize: '43"',
      tvType: 'LCD',
      issueCategoryId: catDisplayId,
      problemDescription: 'Colored lines running vertically from the top edge after cleaning screen with damp cloth.',
      preferredDate: formatDateStr(datePast(1)),
      preferredTime: '02:00 PM - 05:00 PM',
      urgencyLevel: 'Normal',
      status: 'APPOINTMENT_SCHEDULED',
      priorityScore: 4,
      createdAt: datePast(1),
      updatedAt: datePast(1)
    },
    {
      id: reqId3,
      ticketNumber: 'TV-2026-0003',
      customerId: customerId3,
      tvBrand: 'Sony',
      tvModel: 'KD-55X74K',
      tvSize: '55"',
      tvType: 'OLED',
      issueCategoryId: catPowerId,
      problemDescription: 'Completely dead. No power LED, no sound. Tested adapter on another socket, still dead.',
      preferredDate: formatDateStr(datePast(3)),
      preferredTime: '02:00 PM - 05:00 PM',
      urgencyLevel: 'Emergency',
      status: 'REPAIR_COMPLETED',
      priorityScore: 9,
      createdAt: datePast(5),
      updatedAt: datePast(2)
    }
  ]);

  // 6. Seed Appointments
  console.log("Seeding appointments...");
  const apptId2 = 'e0a80101-0000-0000-0000-000000000002';
  const apptId3 = 'e0a80101-0000-0000-0000-000000000003';

  await db.insert(schema.appointments).values([
    {
      id: apptId2,
      requestId: reqId2,
      technicianId: userTechId,
      visitDate: formatDateStr(dateFuture(1)),
      visitSlot: '10:00 AM - 01:00 PM',
      status: 'SCHEDULED',
      createdAt: datePast(1),
      updatedAt: datePast(1)
    },
    {
      id: apptId3,
      requestId: reqId3,
      technicianId: userTechId,
      visitDate: formatDateStr(datePast(4)),
      visitSlot: '02:00 PM - 05:00 PM',
      status: 'COMPLETED',
      createdAt: datePast(5),
      updatedAt: datePast(4)
    }
  ]);

  // 7. Seed Job Cards
  console.log("Seeding job cards...");
  const jcId3 = 'f0a80101-0000-0000-0000-000000000003';

  await db.insert(schema.jobCards).values([
    {
      id: jcId3,
      requestId: reqId3,
      ticketNumber: 'TV-2026-0003',
      diagnosisNotes: 'Power regulator IC shorted on power supply board due to lightning surge.',
      partsReplaced: 'Regulator IC, Fuse, 2x Filter Capacitors',
      estimatedCost: '1800.00',
      finalCost: '1800.00',
      warrantyDays: 90,
      technicianSignature: 'Dinesh',
      createdAt: datePast(4),
      updatedAt: datePast(4)
    }
  ]);

  // 8. Seed Invoices
  console.log("Seeding invoices...");
  const invId3 = 'f0a80101-0000-0000-0000-000000000103';

  await db.insert(schema.invoices).values([
    {
      id: invId3,
      requestId: reqId3,
      invoiceNumber: 'INV-2026-0003',
      totalAmount: '1800.00',
      taxAmount: '0.00',
      paymentStatus: 'PAID',
      paymentMethod: 'UPI',
      downloadUrl: '/invoices/INV-2026-0003.pdf',
      createdAt: datePast(4),
      updatedAt: datePast(4)
    }
  ]);

  // 9. Seed Notifications
  console.log("Seeding notifications...");
  await db.insert(schema.notifications).values([
    { id: 'f0a80101-0000-0000-0000-000000000201', requestId: reqId1, type: 'WHATSAPP', recipient: '9876543210', message: 'Booking received successfully. Ticket: TV-2026-0001', status: 'SENT', sentAt: datePast(2), createdAt: datePast(2) },
    { id: 'f0a80101-0000-0000-0000-000000000202', requestId: reqId2, type: 'WHATSAPP', recipient: '9876543211', message: 'Technician visit scheduled for tomorrow morning. Dinesh Electronics.', status: 'SENT', sentAt: datePast(1), createdAt: datePast(1) }
  ]);

  // 10. Seed Uploaded Files
  console.log("Seeding uploaded files...");
  await db.insert(schema.uploadedFiles).values([
    { id: 'f0a80101-0000-0000-0000-000000000301', requestId: reqId1, fileUrl: 'https://res.cloudinary.com/mock/image/upload/v1/samsung_blinking.jpg', fileType: 'tv_image', createdAt: datePast(2) }
  ]);

  // 11. Seed Customer Notes
  console.log("Seeding customer notes...");
  await db.insert(schema.customerNotes).values([
    { id: 'f0a80101-0000-0000-0000-000000000401', requestId: reqId1, authorId: userAdminId, noteText: 'Customer requested technician call 10 mins before arrival.', isInternal: true, createdAt: datePast(2) }
  ]);

  // 12. Seed Analytics snapshots
  console.log("Seeding analytics snapshots...");
  await db.insert(schema.analytics).values([
    { id: 'f0a80101-0000-0000-0000-000000000501', metricName: 'daily_revenue', metricValue: '1800.00', recordedDate: formatDateStr(datePast(4)), createdAt: datePast(4) }
  ]);

  console.log("Dinesh Electronics Premium database seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seeding failed:");
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
