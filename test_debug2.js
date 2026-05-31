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
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim();
      process.env[key] = val;
    }
  });
} catch (err) { console.error('env parse error:', err); }

console.log('SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ set' : '❌ missing');
console.log('SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY ? '✅ set (' + process.env.SUPABASE_SERVICE_ROLE_KEY.slice(0,12) + '...)' : '❌ missing');

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://sftytfdrwbujeulockfp.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'missing-supabase-service-role-key',
  { auth: { persistSession: false, autoRefreshToken: false } }
);

async function runTests() {
  // Test 1: direct query
  console.log('\n=== Test 1: Direct query service_requests ===');
  const { data, error } = await supabaseAdmin
    .from('service_requests')
    .select('*, customers(*)')
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('❌ ERROR:', JSON.stringify(error, null, 2));
  } else {
    console.log(`✅ Found ${data.length} records`);
    data.forEach(r => {
      console.log(`  - ${r.ticket_id} | ${r.status} | customer: ${r.customers?.name}`);
    });
  }

  // Test 2: getDashboardStats simulation
  console.log('\n=== Test 2: Dashboard stats simulation ===');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const { count: newToday } = await supabaseAdmin
    .from('service_requests')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', today.toISOString());
  
  const statuses = ['PENDING_REVIEW', 'VERIFIED', 'APPOINTMENT_SCHEDULED', 'IN_PROGRESS', 'REPAIR_COMPLETED', 'CANCELLED'];
  const pipelineCounts = {};
  for (const st of statuses) {
    const { count } = await supabaseAdmin
      .from('service_requests')
      .select('*', { count: 'exact', head: true })
      .eq('status', st);
    pipelineCounts[st] = count || 0;
  }
  
  console.log('newToday:', newToday);
  console.log('pipelineCounts:', pipelineCounts);

  // Test 3: Track lookup
  console.log('\n=== Test 3: Track lookup ===');
  if (data && data.length > 0) {
    const firstTicket = data[0];
    const { data: tracked, error: trackErr } = await supabaseAdmin
      .from('service_requests')
      .select('*, customers(*), status_updates(*)')
      .eq('ticket_id', firstTicket.ticket_id);
    
    if (trackErr) console.error('Track error:', trackErr);
    else {
      const t = tracked[0];
      console.log(`Ticket: ${t.ticket_id}, Status: ${t.status}`);
      console.log(`Customer: ${t.customers?.name}, Phone: ${t.customers?.phone}`);
      console.log(`Status updates: ${t.status_updates?.length}`);
    }
  }
}

runTests().catch(console.error);
