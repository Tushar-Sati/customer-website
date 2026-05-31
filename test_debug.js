const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

// Parse .env.local keys
try {
  const envContent = fs.readFileSync('.env.local', 'utf8');
  envContent.split(/\r?\n/).forEach(line => {
    const parts = line.split('=');
    if (parts.length >= 2) {
      const key = parts[0].trim();
      const val = parts.slice(1).join('=').trim();
      process.env[key] = val;
    }
  });
} catch (err) { console.error(err); }

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function testApiEndpoints() {
  // Simulate exactly what the dashboard's stats API does
  console.log('\n=== Simulating /api/admin/stats ===');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = today.toISOString().split('T')[0];
  console.log('todayStr:', todayStr);

  const { count: totalRequests } = await supabase
    .from('service_requests')
    .select('*', { count: 'exact', head: true });
  console.log('totalRequests:', totalRequests);

  const { count: newToday } = await supabase
    .from('service_requests')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', today.toISOString());
  console.log('newToday:', newToday);

  const { count: activeRepairs } = await supabase
    .from('service_requests')
    .select('*', { count: 'exact', head: true })
    .not('status', 'in', '("REPAIR_COMPLETED","CANCELLED")');
  console.log('activeRepairs:', activeRepairs);

  // Check what mapRequestToCamelCase returns  
  console.log('\n=== Simulating /api/admin/tickets (getTickets) ===');
  const { data: ticketData, error: ticketErr } = await supabase
    .from('service_requests')
    .select('*, customers(*)')
    .order('created_at', { ascending: false });
  
  if (ticketErr) {
    console.error('ERROR getTickets:', ticketErr);
  } else {
    console.log(`tickets count: ${ticketData.length}`);
    ticketData.forEach(t => {
      // This is what mapRequestToCamelCase returns
      const mapped = {
        id: t.id,
        ticketNumber: t.ticket_id,  // THIS IS THE KEY MAPPING
        tvBrand: t.tv_brand,
        tvModel: t.tv_model,
        tvSize: t.tv_size,
        issueCategory: t.issue_category,
        urgencyLevel: t.urgency,    // maps urgency -> urgencyLevel
        status: t.status,
        customer: t.customers ? { name: t.customers.name, mobile: t.customers.phone } : null
      };
      console.log('  mapped ticket:', JSON.stringify(mapped));
    });
  }

  // Test the track endpoint simulation
  console.log('\n=== Simulating /api/public/track?ticket=TV-2026-62056&mobile=9905437034 ===');
  const { data: trackData, error: trackErr } = await supabase
    .from('service_requests')
    .select('*, customers(*), uploaded_images(*), status_updates(*)')
    .eq('ticket_id', 'TV-2026-62056');
  
  if (trackErr) {
    console.error('Track error:', trackErr);
  } else if (!trackData || trackData.length === 0) {
    console.log('No ticket found');
  } else {
    const t = trackData[0];
    console.log('Found ticket:', t.ticket_id, t.status);
    console.log('Customer:', t.customers?.name, 'phone:', t.customers?.phone);
    console.log('Mobile match check: 9905437034 ===', t.customers?.phone, ':', '9905437034' === t.customers?.phone);
  }
}

testApiEndpoints().catch(console.error);
