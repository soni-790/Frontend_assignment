import React, { useState } from "react";
import clsx from "clsx";

function DataTable({ data, columns, loading, selectable, onRowSelect }) {
  const [sortConfig, setSortConfig] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);

  const sortedData = React.useMemo(() => {
    if (!sortConfig) return data;
    return [...data].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key])
        return sortConfig.direction === "asc" ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key])
        return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  const toggleSort = (key) => {
    setSortConfig((prev) => {
      if (prev && prev.key === key && prev.direction === "asc") {
        return { key, direction: "desc" };
      }
      return { key, direction: "asc" };
    });
  };

  const handleRowSelect = (row) => {
    let updated;
    if (selectedRows.includes(row)) {
      updated = selectedRows.filter((r) => r !== row);
    } else {
      updated = [...selectedRows, row];
    }
    setSelectedRows(updated);
    onRowSelect && onRowSelect(updated);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
      {loading ? (
        <div className="p-6 text-center text-gray-500">Loading...</div>
      ) : data.length === 0 ? (
        <div className="p-6 text-center text-gray-500">No data available</div>
      ) : (
        <table className="min-w-full divide-y divide-gray-500 dark:divide-gray-700">
          <thead className="bg-blue-100 dark:bg-gray-700">
            <tr>
              {selectable && <th className="px-4 py-2"></th>}
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => col.sortable && toggleSort(col.dataIndex)}
                  className={clsx(
                    "px-4 py-3 text-left text-sm font-semibold cursor-pointer select-none",
                    col.sortable && "hover:text-blue-600"
                  )}
                >
                  {col.title}
                  {sortConfig?.key === col.dataIndex &&
                    (sortConfig.direction === "asc" ? " 🔼" : " 🔽")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {sortedData.map((row, i) => (
              <tr
                key={i}
                className={clsx(
                  "hover:bg-blue-50 dark:hover:bg-gray-700 transition",
                  selectable && selectedRows.includes(row) && "bg-blue-100"
                )}
              >
                {selectable && (
                  <td className="px-4 py-2">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(row)}
                      onChange={() => handleRowSelect(row)}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-2 text-gray-800 dark:text-gray-500">
                    {row[col.dataIndex]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DataTable;
