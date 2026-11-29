/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is the admin services page component that allows administrators to manage the services displayed on their portfolio. It provides functionality for adding, editing, and deleting services, as well as viewing service details. The component fetches data from the admin API and handles errors gracefully.

*/

import DataTable from "../../components/admin/DataTable";

const columns = [
  { key: "image", label: "Image", type: "image" },
  { key: "title", label: "Service" },
  { key: "description", label: "Description" }
];

const fields = [
  { name: "title", label: "Service Title", required: true },
  { name: "description", label: "Description", type: "textarea", required: true },
  { name: "image", label: "Service Image", type: "image", removeField: "removeImage" }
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