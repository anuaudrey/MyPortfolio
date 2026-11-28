
import DataTable from "../../components/admin/DataTable";

const columns = [
  { key: "firstName", label: "First Name" },
  { key: "lastName", label: "Last Name" },
  { key: "email", label: "Email" }
];

const fields = [
  { name: "firstName", label: "First Name", required: true },
  { name: "lastName", label: "Last Name", required: true },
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
