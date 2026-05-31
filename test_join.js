const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

// Parse .env.local keys
try {
  const envContent = fs.readFileSync('.env.local', 'utf8');
  envContent.split(/\r?\n/).forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx > 0) {
      process.env[trimmed.slice(0, eqIdx).trim()] = trimmed.slice(eqIdx + 1).trim();
    }
  });
} catch (err) {}

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } }
);

async function test() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = today.toISOString().split('T')[0];

  const totalRequestsRes = await supabaseAdmin
    .from('service_requests')
    .select('*', { count: 'exact', head: true });
  console.log('Total Requests:', totalRequestsRes.count, 'error:', totalRequestsRes.error);

  const totalCustomersRes = await supabaseAdmin
    .from('customers')
    .select('*', { count: 'exact', head: true });
  console.log('Total Customers:', totalCustomersRes.count, 'error:', totalCustomersRes.error);

  const newTodayRes = await supabaseAdmin
    .from('service_requests')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', today.toISOString());
  console.log('New Today:', newTodayRes.count, 'error:', newTodayRes.error);

  const activeRepairsRes = await supabaseAdmin
    .from('service_requests')
    .select('*', { count: 'exact', head: true })
    .not('status', 'in', '("REPAIR_COMPLETED","CANCELLED")');
  console.log('Active Repairs:', activeRepairsRes.count, 'error:', activeRepairsRes.error);

  const urgentActiveRes = await supabaseAdmin
    .from('service_requests')
    .select('*', { count: 'exact', head: true })
    .not('status', 'in', '("REPAIR_COMPLETED","CANCELLED")')
    .eq('urgency', 'Urgent');
  console.log('Urgent Active:', urgentActiveRes.count, 'error:', urgentActiveRes.error);

  const appointmentsTodayRes = await supabaseAdmin
    .from('service_requests')
    .select('*', { count: 'exact', head: true })
    .eq('visit_date', todayStr);
  console.log('Appointments Today:', appointmentsTodayRes.count, 'error:', appointmentsTodayRes.error);

  const statuses = ['PENDING_REVIEW', 'VERIFIED', 'APPOINTMENT_SCHEDULED', 'IN_PROGRESS', 'REPAIR_COMPLETED', 'CANCELLED'];
  for (const st of statuses) {
    const res = await supabaseAdmin
      .from('service_requests')
      .select('*', { count: 'exact', head: true })
      .eq('status', st);
    console.log(`Pipeline ${st}:`, res.count, 'error:', res.error);
  }
}

test().catch(console.error);
