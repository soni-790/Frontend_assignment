import InputField from "./InputField";

export default {
  title: "Components/InputField",
  component: InputField,
};

export const Default = {
  args: {
    label: "Username",
    placeholder: "Enter username",
    helperText: "This will be public",
  },
};

export const Error = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    invalid: true,
    errorMessage: "Invalid email format",
  },
};

export const Password = {
  args: {
    label: "Password",
    placeholder: "Enter password",
    type: "password",
    showPasswordToggle: true,
  },
};

export const Loading = {
  args: {
    label: "Search",
    placeholder: "Searching...",
    loading: true,
  },
};

export const Variants = () => (
  <div className="space-y-4">
    <InputField label="Filled" placeholder="Filled input" variant="filled" />
    <InputField label="Outlined" placeholder="Outlined input" variant="outlined" />
    <InputField label="Ghost" placeholder="Ghost input" variant="ghost" />
  </div>
);
