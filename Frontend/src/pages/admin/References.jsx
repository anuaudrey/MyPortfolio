
/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is the admin references page component that allows administrators to manage professional references and testimonials. It provides functionality for adding, editing, and deleting reference entries, as well as viewing reference details. The component fetches data from the admin API and handles errors gracefully.

*/
import DataTable from "../../components/admin/DataTable";

const columns = [
  { key: "name", label: "Name" },
  { key: "position", label: "Position" },
  { key: "company", label: "Company" },
  { key: "testimonial", label: "Testimonial" }
];

const fields = [
  { name: "name", label: "Full Name", required: true },
  { name: "position", label: "Position", required: true },
  { name: "company", label: "Company", required: true },
  { name: "testimonial", label: "Testimonial", type: "textarea", required: true }
];

export default function References() {
  return (
    <DataTable title="References" description="Manage professional references and testimonials." resource="references" columns={columns} fields={fields} />
  );
}