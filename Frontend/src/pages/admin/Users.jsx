/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is the admin users page component that allows administrators to manage user accounts for their portfolio. It provides functionality for adding, editing, and deleting user entries, as well as viewing user details. The component fetches data from the admin API and handles errors gracefully.

*/import DataTable from "../../components/admin/DataTable";

const columns = [
  { key: "user", label: "User", type: "user", searchKeys: ["firstname", "lastname", "email"] },
  { key: "created", label: "Date Joined", type: "date" }
];

const fields = [
  { name: "firstname", label: "First Name", required: true, maxLength: 100, autoComplete: "given-name" },
  { name: "lastname", label: "Last Name", required: true, maxLength: 100, autoComplete: "family-name" },
  { name: "email", label: "Email", type: "email", required: true, maxLength: 254, autoComplete: "email" },
  { name: "password", label: "Password", type: "password", requiredOnCreate: true, minLength: 8, autoComplete: "new-password" },
  { name: "confirmPassword", label: "Confirm Password", type: "password", requiredOnCreate: true, confirmWith: "password", submit: false, autoComplete: "new-password" }
];

export default function Users() {
  return (
    <DataTable title="Users" description="Manage registered accounts for your portfolio." resource="users" columns={columns} fields={fields} />
  );
}