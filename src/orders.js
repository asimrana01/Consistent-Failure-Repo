// Returns the total price of one order
async function getOrderTotal(db, orderId) {
  const { rows } = await db.query(
    'SELECT SUM(price) AS total FROM order_items WHERE order_id = $1',
    [orderId]
  );
  return Number(rows[0].total);
}

module.exports = { getOrderTotal };
