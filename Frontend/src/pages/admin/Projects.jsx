
import DataTable from "../../components/admin/DataTable";

const columns = [
  { key: "title", label: "Project Title" },
  { key: "description", label: "Description" },
  { key: "technologies", label: "Technologies" }
];

const fields = [
  { name: "title", label: "Project Title", required: true },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    required: true
  },
  {
    name: "technologies",
    label: "Technologies"
  }
];

export default function Projects() {
  return (
    <DataTable
      title="Projects"
      description="Add, update, and manage your portfolio projects."
      resource="projects"
      columns={columns}
      fields={fields}
    />
  );
}
