import { db } from './index';
import { customers, serviceRequests, inventory } from './schema';

async function main() {
  console.log("Seeding started...");
  
  // Clear tables
  await db.delete(serviceRequests);
  await db.delete(customers);
  await db.delete(inventory);
  
  console.log("Cleared existing tables.");
  
  // 1. Seed Inventory
  await db.insert(inventory).values([
    {
      partName: 'Samsung 55" LED Backlight Strip',
      partNumber: 'MS-L1250-V2',
      brand: 'Samsung',
      quantity: 12,
      minQuantity: 4,
      cost: '1800.00'
    },
    {
      partName: 'LG 43" Power Supply Board',
      partNumber: 'EAY64907901',
      brand: 'LG',
      quantity: 3,
      minQuantity: 5,
      cost: '2400.00'
    },
    {
      partName: 'Sony Bravia T-Con Board',
      partNumber: 'T550HVN06.1',
      brand: 'Sony',
      quantity: 7,
      minQuantity: 2,
      cost: '3200.00'
    },
    {
      partName: 'Samsung Main Logic Board',
      partNumber: 'BN94-12432A',
      brand: 'Samsung',
      quantity: 2,
      minQuantity: 3,
      cost: '4500.00'
    },
    {
      partName: 'Universal Backlight LED Driver',
      partNumber: 'CA-288',
      brand: 'Other',
      quantity: 25,
      minQuantity: 10,
      cost: '450.00'
    },
    {
      partName: 'Sony 32" Panel Board',
      partNumber: 'V320BJ7-PE1',
      brand: 'Sony',
      quantity: 0,
      minQuantity: 3,
      cost: '1500.00'
    }
  ]);
  console.log("Seeded inventory.");

  // 2. Seed Customers
  const seededCustomers = await db.insert(customers).values([
    {
      name: 'Amit Sharma',
      mobile: '9876543210',
      email: 'amit.sharma@gmail.com',
      address: 'House 123, Sector 14',
      city: 'Gurugram',
      pincode: '122001',
      isVerified: true,
      totalRequests: 2
    },
    {
      name: 'Priya Singh',
      mobile: '9876543211',
      email: 'priya.singh@yahoo.com',
      address: 'Flat 402, Block C, Maple Heights',
      city: 'Gurugram',
      pincode: '122018',
      isVerified: true,
      totalRequests: 1
    },
    {
      name: 'Rahul Verma',
      mobile: '9876543212',
      email: 'rahul.verma@outlook.com',
      address: 'Shop 12, Sohna Road',
      city: 'Gurugram',
      pincode: '122103',
      isVerified: true,
      totalRequests: 1
    },
    {
      name: 'Sneha Gupta',
      mobile: '9876543213',
      email: 'sneha.gupta@gmail.com',
      address: 'Pocket D-3, Vasant Kunj',
      city: 'Delhi',
      pincode: '110070',
      isVerified: false,
      totalRequests: 1
    },
    {
      name: 'Vikram Malhotra',
      mobile: '9876543214',
      email: 'vikram.m@techcorp.com',
      address: 'Villa 45, DLF Phase 1',
      city: 'Gurugram',
      pincode: '122002',
      isVerified: true,
      totalRequests: 1
    }
  ]).returning();
  console.log("Seeded customers.");

  // Helper date utility
  const getPastDate = (daysAgo: number) => {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return d;
  };

  const getFutureDate = (daysAhead: number) => {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d;
  };

  // Format date YYYY-MM-DD
  const formatDate = (date: Date) => date.toISOString().split('T')[0];

  // 3. Seed Service Requests / Tickets
  await db.insert(serviceRequests).values([
    {
      ticketNumber: 'TFP-2026-00101',
      customerId: seededCustomers[0].id,
      tvBrand: 'Samsung',
      tvModel: 'UA43AU7700',
      tvSize: '43"',
      tvType: 'Smart TV LED',
      issueCategory: 'No Power',
      issueDescription: 'Standby light blinking red, but screen remains black and TV does not turn on.',
      preferredDate: formatDate(getPastDate(2)),
      preferredSlot: '10:00 AM - 01:00 PM',
      urgencyLevel: 'Urgent',
      address: seededCustomers[0].address || '',
      city: seededCustomers[0].city || '',
      pincode: seededCustomers[0].pincode || '',
      status: 'VERIFIED',
      priorityScore: 8,
      createdAt: getPastDate(2)
    },
    {
      ticketNumber: 'TFP-2026-00102',
      customerId: seededCustomers[1].id,
      tvBrand: 'LG',
      tvModel: '43LM5600PTC',
      tvSize: '43"',
      tvType: 'Smart TV LED',
      issueCategory: 'Display Issue',
      issueDescription: 'Horizontal and vertical colored lines appearing all over the screen.',
      preferredDate: formatDate(getPastDate(1)),
      preferredSlot: '02:00 PM - 05:00 PM',
      urgencyLevel: 'Normal',
      address: seededCustomers[1].address || '',
      city: seededCustomers[1].city || '',
      pincode: seededCustomers[1].pincode || '',
      status: 'APPOINTMENT_SCHEDULED',
      visitDate: formatDate(getFutureDate(1)),
      visitSlot: '10:00 AM - 01:00 PM',
      priorityScore: 4,
      createdAt: getPastDate(1)
    },
    {
      ticketNumber: 'TFP-2026-00103',
      customerId: seededCustomers[2].id,
      tvBrand: 'Sony',
      tvModel: 'KD-55X74K',
      tvSize: '55"',
      tvType: '4K Ultra HD LED',
      issueCategory: 'Sound Issue',
      issueDescription: 'Video works perfectly, but no audio output from internal speakers. External soundbar works.',
      preferredDate: formatDate(getPastDate(3)),
      preferredSlot: '02:00 PM - 05:00 PM',
      urgencyLevel: 'Normal',
      address: seededCustomers[2].address || '',
      city: seededCustomers[2].city || '',
      pincode: seededCustomers[2].pincode || '',
      status: 'IN_PROGRESS',
      visitDate: formatDate(getPastDate(1)),
      visitSlot: '02:00 PM - 05:00 PM',
      diagnosisNotes: 'Speaker coils found open. Need to replace speaker modules.',
      partsRequired: 'Sony KD speaker set S-342',
      estimatedCost: '1800.00',
      priorityScore: 3,
      createdAt: getPastDate(3)
    },
    {
      ticketNumber: 'TFP-2026-00104',
      customerId: seededCustomers[3].id,
      tvBrand: 'Samsung',
      tvModel: 'UA55TU8000',
      tvSize: '55"',
      tvType: 'Smart TV QLED',
      issueCategory: 'Screen Flickering',
      issueDescription: 'Screen flickers continuously every 2-3 seconds. Backlight seems unstable.',
      preferredDate: formatDate(getFutureDate(2)),
      preferredSlot: '10:00 AM - 01:00 PM',
      urgencyLevel: 'Emergency',
      address: seededCustomers[3].address || '',
      city: seededCustomers[3].city || '',
      pincode: seededCustomers[3].pincode || '',
      status: 'PENDING_REVIEW',
      priorityScore: 9,
      createdAt: new Date()
    },
    {
      ticketNumber: 'TFP-2026-00105',
      customerId: seededCustomers[4].id,
      tvBrand: 'Sony',
      tvModel: 'KDL-32W600D',
      tvSize: '32"',
      tvType: 'HD Smart LED',
      issueCategory: 'No Power',
      issueDescription: 'No power. Completely dead, no standby light. Power adapter voltage checked and seems normal.',
      preferredDate: formatDate(getPastDate(5)),
      preferredSlot: '10:00 AM - 01:00 PM',
      urgencyLevel: 'Normal',
      address: seededCustomers[4].address || '',
      city: seededCustomers[4].city || '',
      pincode: seededCustomers[4].pincode || '',
      status: 'REPAIR_COMPLETED',
      visitDate: formatDate(getPastDate(4)),
      visitSlot: '10:00 AM - 01:00 PM',
      diagnosisNotes: 'Motherboard power rail fuse blown due to voltage surge.',
      partsRequired: 'Motherboard Fuse & regulator IC',
      estimatedCost: '1200.00',
      finalCost: '1200.00',
      warrantyDays: 90,
      createdAt: getPastDate(5)
    }
  ]);
  console.log("Seeded service requests.");
  console.log("Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seeding failed:");
    console.error(e);
  });
