import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

// Load .env relative to this script's location
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const BASE_URL = 'http://localhost:3000';
let authCookie = '';

async function runTests() {
  console.log('--- STARTING ADMIN API TESTS ---');

  const adminEmail = process.env.ADMIN_EMAIL || 'admin';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

  // 1. Authentication (Manual Token Generation)
  console.log('\n[TEST] 1. Authentication');
  try {
    const secret = process.env.ADMIN_SESSION_SECRET;
    if (!secret) throw new Error('ADMIN_SESSION_SECRET not found in .env');

    const payload = {
      email: "test@admin.com",
      name: "Test Admin",
      role: "super-admin",
      expiresAt: Date.now() + 1000 * 60 * 60 * 12
    };

    const toBase64Url = (input) => Buffer.from(input, 'utf8').toString('base64url');
    const sign = (data) => {
      import('crypto').then(crypto => {
        // dynamic import not strictly needed if we just import it at top
      });
    };
    
    const crypto = await import('crypto');
    const encodedPayload = toBase64Url(JSON.stringify(payload));
    const signature = crypto.createHmac('sha256', secret).update(encodedPayload).digest('base64url');
    const token = `${encodedPayload}.${signature}`;

    authCookie = `ycs_admin_session=${token}`;
    console.log('✅ Login successful. Auth token manually generated.');
  } catch (err) {
    console.error('❌ Login failed:', err.message);
    process.exit(1);
  }

  // Helper for authenticated requests
  const fetchAuth = async (endpoint, options = {}) => {
    return fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        ...options.headers,
        Cookie: authCookie,
      },
    });
  };

  // 2. Read Operations
  console.log('\n[TEST] 2. Read Operations');
  const endpoints = [
    '/api/admin/products',
    '/api/admin/categories',
    '/api/admin/orders',
    '/api/admin/customers',
    '/api/admin/banners',
    '/api/admin/announcements'
  ];

  for (const ep of endpoints) {
    try {
      const res = await fetchAuth(ep);
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data = await res.json();
      console.log(`✅ GET ${ep} -> Success (Items: ${Array.isArray(data) ? data.length : 'Obj'})`);
    } catch (err) {
      console.error(`❌ GET ${ep} -> Failed:`, err.message);
    }
  }

  // 3. Write Operations (Categories)
  console.log('\n[TEST] 3. Write Operations (Categories)');
  let testCategoryId = null;

  try {
    // CREATE
    const createRes = await fetchAuth('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Automated Test Category',
        slug: `test-cat-${Date.now()}`,
        description: 'Testing creation',
        is_active: false,
        sort_order: 999
      })
    });

    if (!createRes.ok) throw new Error(`Create failed: ${createRes.status}`);
    const createdData = await createRes.json();
    testCategoryId = createdData.category.id;
    console.log('✅ POST /api/admin/categories -> Created ID:', testCategoryId);

    // UPDATE (using POST with id)
    const updateRes = await fetchAuth(`/api/admin/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: testCategoryId,
        slug: `test-cat-${Date.now()}`,
        name: 'Updated Test Category'
      })
    });
    if (!updateRes.ok) throw new Error(`Update failed: ${updateRes.status}`);
    console.log('✅ POST /api/admin/categories (Update) -> Successfully updated');

    // DELETE (body contains id)
    const deleteRes = await fetchAuth(`/api/admin/categories`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: testCategoryId })
    });
    if (!deleteRes.ok) throw new Error(`Delete failed: ${deleteRes.status}`);
    console.log('✅ DELETE /api/admin/categories -> Successfully deleted');

  } catch (err) {
    console.error('❌ Category mutation failed:', err.message);
  }

  // 4. Logout
  console.log('\n[TEST] 4. Logout');
  try {
    const logoutRes = await fetchAuth('/api/admin/logout', { method: 'POST' });
    if (!logoutRes.ok) throw new Error(`Logout failed: ${logoutRes.status}`);
    console.log('✅ Logout successful.');
  } catch (err) {
    console.error('❌ Logout failed:', err.message);
  }

  console.log('\n--- ADMIN API TESTS COMPLETE ---');
}

runTests();
