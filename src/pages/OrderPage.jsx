import { useState } from "react";

function OrderPage({
  table,
  tables,
  setTables,
  menu,
  onBack,
}) {
  const existingTable =
    tables.find((t) => t.id === table.id) || table;

  const [order, setOrder] = useState(
    existingTable.orders || []
  );

  const addItem = (item) => {
    const existing = order.find(
      (o) => o.id === item.id
    );

    if (existing) {
      setOrder(
        order.map((o) =>
          o.id === item.id
            ? {
                ...o,
                quantity: o.quantity + 1,
              }
            : o
        )
      );
    } else {
      setOrder([
        ...order,
        {
          ...item,
          quantity: 1,
        },
      ]);
    }
  };

  const removeItem = (id) => {
    const existing = order.find(
      (o) => o.id === id
    );

    if (!existing) return;

    if (existing.quantity === 1) {
      setOrder(
        order.filter((o) => o.id !== id)
      );
    } else {
      setOrder(
        order.map((o) =>
          o.id === id
            ? {
                ...o,
                quantity: o.quantity - 1,
              }
            : o
        )
      );
    }
  };

  const saveOrder = () => {
    const updatedTables = tables.map((t) =>
      t.id === table.id
        ? {
            ...t,
            orders: order,
          }
        : t
    );

    setTables(updatedTables);

    alert("Order Saved");

    onBack();
  };

  const completePayment = () => {
    const updatedTables = tables.map((t) =>
      t.id === table.id
        ? {
            ...t,
            orders: [],
          }
        : t
    );

    setTables(updatedTables);

    alert("Payment Complete");

    onBack();
  };

  const total = order.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container">
      <h1>{table.name}</h1>

      <button onClick={onBack}>
        Back
      </button>

      <div className="order-layout">
        <div className="menu-section">
          <h2>Menu</h2>

          {menu.map((item) => (
            <div
              key={item.id}
              className="menu-item"
            >
              <span>
                {item.name} - {item.price} ден
              </span>

              <button
                onClick={() => addItem(item)}
              >
                Add
              </button>
            </div>
          ))}
        </div>

        <div className="current-order">
          <h2>Current Order</h2>

          {order.length === 0 && (
            <p>No items yet.</p>
          )}

          {order.map((item) => (
            <div
              key={item.id}
              className="order-item"
            >
              <span>
                {item.name} x{item.quantity}
              </span>

              <div>
                <button
                  onClick={() =>
                    addItem(item)
                  }
                >
                  +
                </button>

                <button
                  onClick={() =>
                    removeItem(item.id)
                  }
                >
                  -
                </button>
              </div>
            </div>
          ))}

          <h2>Total: {total} ден</h2>

          <button onClick={saveOrder}>
            Save Order
          </button>

          <button
            onClick={completePayment}
          >
            Complete Payment
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderPage;