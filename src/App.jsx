import { useState, useEffect } from "react";
import LoginPage from "./pages/LoginPage";
import TablesPage from "./pages/TablesPage";
import OrderPage from "./pages/OrderPage";
import AdminPage from "./pages/AdminPage";
import { defaultTables, defaultMenu } from "./data/defaultData";

function App() {
  const [screen, setScreen] = useState("login");
  const [selectedTable, setSelectedTable] = useState(null);

  const [tables, setTables] = useState(() => {
    const saved = localStorage.getItem("tables");
    return saved ? JSON.parse(saved) : defaultTables;
  });

  const [menu, setMenu] = useState(() => {
    const saved = localStorage.getItem("menu");
    return saved ? JSON.parse(saved) : defaultMenu;
  });

  useEffect(() => {
    localStorage.setItem("tables", JSON.stringify(tables));
  }, [tables]);

  useEffect(() => {
    localStorage.setItem("menu", JSON.stringify(menu));
  }, [menu]);

  const login = (code) => {
    if (code === "1234") {
      setScreen("admin");
    } else if (code === "1") {
      setScreen("tables");
    } else {
      alert("Invalid code");
    }
  };

  return (
    <>
      {screen === "login" && <LoginPage onLogin={login} />}

      {screen === "tables" && (
  <TablesPage
    tables={tables}
    onBack={() => setScreen("login")}
    onSelectTable={(table) => {
      setSelectedTable(table);
      setScreen("order");
    }}
  />
)}

      {screen === "order" && selectedTable && (
        <OrderPage
          table={selectedTable}
          tables={tables}
          setTables={setTables}
          menu={menu}
          onBack={() => setScreen("tables")}
        />
      )}

      {screen === "admin" && (
        <AdminPage
          tables={tables}
          setTables={setTables}
          menu={menu}
          setMenu={setMenu}
          onBack={() => setScreen("login")}
        />
      )}
    </>
  );
}

export default App;