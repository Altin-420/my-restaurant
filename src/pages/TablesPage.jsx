function TablesPage({
  tables,
  onSelectTable,
  onBack,
}) {
  return (
    <div className="container">
      <h1>Select Table</h1>

      <button onClick={onBack}>
        Back To Login
      </button>

      <div className="tables-grid">
        {tables.map((table) => (
          <div
            key={table.id}
            className={
              table.orders.length > 0
                ? "table occupied"
                : "table available"
            }
            onClick={() => onSelectTable(table)}
          >
            <h3>{table.name}</h3>

            <p>
              {table.orders.length > 0
                ? "Occupied"
                : "Available"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TablesPage;