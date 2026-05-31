const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

// Manually parse .env.local keys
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
} catch (err) {
  console.error("Failed to read .env.local file:", err);
  process.exit(1);
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log("Testing Supabase Connection...");
console.log("URL:", supabaseUrl);
console.log("Service Key Prefix:", supabaseServiceKey ? supabaseServiceKey.substring(0, 15) : "undefined");

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Error: Missing Supabase URL or Service Role Key in environment!");
  process.exit(1);
}

// Initialize Supabase Client
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function runTest() {
  try {
    // 1. Query admin_users table
    const { data: adminUsers, error: adminError } = await supabase
      .from('admin_users')
      .select('*');

    if (adminError) {
      console.error("❌ Failed to query 'admin_users' table:", adminError);
      process.exit(1);
    }

    console.log("✅ Successfully connected to Supabase!");
    console.log("👥 Admin users found in database:", adminUsers);

    // 2. Query service requests table
    const { data: tickets, error: ticketError } = await supabase
      .from('service_requests')
      .select('id, ticket_id, status')
      .limit(3);

    if (ticketError) {
      console.warn("⚠️ Warning: Failed to query 'service_requests' table (check if database schema is applied):", ticketError);
    } else {
      console.log("✅ Successfully read 'service_requests'. Sample tickets:", tickets);
    }
    
    process.exit(0);
  } catch (err) {
    console.error("❌ Exception during connection test:", err);
    process.exit(1);
  }
}

runTest();
