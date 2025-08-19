import React, { useState } from "react";
import InputField from "./components/InputField";

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 p-6 space-y-6">
      <h1 className="text-3xl font-bold text-white drop-shadow-lg">
        InputField Component Demo
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 w-full max-w-md space-y-6">
        {/* Username Input */}
        <InputField
          label="Username"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          helperText="This will be public"
          variant="outlined"
          size="md"
        />

        {/* Password Input */}
        <InputField
          label="Password"
          placeholder="Enter your password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          showPasswordToggle={true}
          invalid={password.length > 0 && password.length < 6}
          errorMessage="Password must be at least 6 characters"
          variant="filled"
          size="md"
        />

        {/* Disabled Example */}
        <InputField
          label="Disabled Input"
          placeholder="Can't type here"
          disabled={true}
          variant="ghost"
        />
      </div>
    </div>
  );
}
