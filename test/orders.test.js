const test = require('node:test');
const assert = require('node:assert');
const { Client } = require('pg');
const { getOrderTotal } = require('../src/orders');

test('order total includes item quantity', async () => {
  const db = new Client({ connectionString: process.env.DATABASE_URL });
  await db.connect();
  try {
    await db.query('CREATE TEMP TABLE order_items (order_id int, price int, quantity int)');
    await db.query('INSERT INTO order_items VALUES (1, 100, 2), (1, 50, 1)');
    assert.strictEqual(await getOrderTotal(db, 1), 250);
  } finally {
    await db.end();
  }
});
