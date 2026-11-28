
import DataTable from "../../components/admin/DataTable";

const columns = [
  { key: "name", label: "Name" },
  { key: "position", label: "Position" },
  { key: "company", label: "Company" }
];

const fields = [
  { name: "name", label: "Full Name", required: true },
  { name: "position", label: "Position" },
  { name: "company", label: "Company" },
  { name: "email", label: "Email", type: "email" }
];

export default function References() {
  return (
    <DataTable
      title="References"
      description="Manage professional references and testimonials."
      resource="references"
      columns={columns}
      fields={fields}
    />
  );
}
