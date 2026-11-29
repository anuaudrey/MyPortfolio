import DataTable from "../../components/admin/DataTable";

const columns = [
  { key: "image", label: "Image", type: "image" },
  { key: "title", label: "Project Title" },
  { key: "description", label: "Description" },
  { key: "completion", label: "Completion Date", type: "date" },
  { key: "role", label: "My Role" },
  { key: "outcome", label: "Outcome" },
  { key: "technologies", label: "Technologies", type: "tags" }
];

const fields = [
  { name: "title", label: "Project Title", required: true },
  { name: "description", label: "Description", type: "textarea", required: true },
  { name: "completion", label: "Completion Date", type: "date" },
  { name: "role", label: "My Role" },
  { name: "outcome", label: "Outcome", type: "textarea" },
  { name: "technologies", label: "Technologies", type: "tags" },
  { name: "image", label: "Project Image", type: "image", removeField: "removeImage" }
];

export default function Projects() {
  return (
    <DataTable title="Projects" description="Add, update, and manage your portfolio projects." resource="projects" columns={columns} fields={fields} />
  );
}