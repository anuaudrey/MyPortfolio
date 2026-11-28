
import DataTable from "../../components/admin/DataTable";

const columns = [
  { key: "title", label: "Service" },
  { key: "description", label: "Description" }
];

const fields = [
  { name: "title", label: "Service Title", required: true },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    required: true
  }
];

export default function Services() {
  return (
    <DataTable
      title="Services"
      description="Manage the services displayed on your portfolio."
      resource="services"
      columns={columns}
      fields={fields}
    />
  );
}
