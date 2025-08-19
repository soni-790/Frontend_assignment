import React, { useState } from "react";
import InputField from "./components/InputField";
import DataTable from "./components/DataTable";

function App() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const data = [
    { id: 1, name: "Alice", age: 25, role: "Developer" },
    { id: 2, name: "Bob", age: 30, role: "Designer" },
    { id: 3, name: "Charlie", age: 28, role: "Manager" },
  ];

  const columns = [
    { key: "name", title: "Name", dataIndex: "name", sortable: true },
    { key: "age", title: "Age", dataIndex: "age", sortable: true },
    { key: "role", title: "Role", dataIndex: "role" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-8">
        UI Components Demo
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 w-full max-w-md mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-200">
          InputField Example
        </h2>
        <InputField
          label="Name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          helperText="Please enter your full name"
          variant="outlined"
          size="md"
        />
        <div className="mt-4">
          <InputField
            label="Password"
            placeholder="Enter password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            errorMessage="Password is required"
            invalid={!password}
            variant="filled"
          />
        </div>
      </div>

      <div className="w-full max-w-4xl">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-200">
          DataTable Example
        </h2>
        <DataTable
          data={data}
          columns={columns}
          selectable={true}
          onRowSelect={(rows) => console.log("Selected rows:", rows)}
        />
      </div>
    </div>
  );
}

export default App;
