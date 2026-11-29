/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is the admin users page component that allows administrators to manage user accounts for their portfolio. It provides functionality for adding, editing, and deleting user entries, as well as viewing user details. The component fetches data from the admin API and handles errors gracefully.

*/
import DataTable from "../../components/admin/DataTable";

const columns = [
  { key: "firstname", label: "First Name" },
  { key: "lastname", label: "Last Name" },
  { key: "email", label: "Email" }
];

const fields = [
  { name: "firstname", label: "First Name", required: true },
  { name: "lastname", label: "Last Name", required: true },
  { name: "email", label: "Email", type: "email", required: true }
];

export default function Users() {
  return (
    <DataTable
      title="Users"
      description="Manage user accounts for your portfolio."
      resource="users"
      columns={columns}
      fields={fields}
    />
  );
}
