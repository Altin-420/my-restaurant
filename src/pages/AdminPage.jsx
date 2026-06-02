import { useState } from "react";

function AdminPage({
  tables,
  setTables,
  menu,
  setMenu,
  onBack,
}) {
  const [itemName, setItemName] =
    useState("");

  const [price, setPrice] =
    useState("");

  const addMenuItem = () => {
    if (!itemName || !price) return;

    setMenu([
      ...menu,
      {
        id: Date.now(),
        name: itemName,
        price: Number(price),
      },
    ]);

    setItemName("");
    setPrice("");
  };

  const deleteItem = (id) => {
    setMenu(
      menu.filter(
        (item) => item.id !== id
      )
    );
  };

  return (
    <div className="container">
      <h1>Admin Panel</h1>

      <button onClick={onBack}>
        Logout
      </button>

      <h2>Add Menu Item</h2>

      <input
        placeholder="Name"
        value={itemName}
        onChange={(e) =>
          setItemName(e.target.value)
        }
      />

      <input
        placeholder="Price"
        value={price}
        onChange={(e) =>
          setPrice(e.target.value)
        }
      />

      <button onClick={addMenuItem}>
        Add Item
      </button>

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
            onClick={() =>
              deleteItem(item.id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminPage;