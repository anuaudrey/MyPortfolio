
import { useCallback, useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  AlertTriangle,
  RefreshCw
} from "lucide-react";

import { adminApi } from "../../services/adminApi";
import CrudDialog from "./CrudDialog";

// Reusable action buttons

function RecordActions({ onEdit, onDelete }) {

  return (
    <div className="flex flex-wrap gap-2">

      <button
        onClick={onEdit}
        className="btn-outline flex items-center gap-2"
      >
        <Pencil size={15} />
        Edit
      </button>

      <button
        onClick={onDelete}
        className="
          flex items-center gap-2
          border border-red-200
          text-red-600 rounded-lg
          px-3 py-2 text-sm
          hover:bg-red-50
          transition-colors
        "
      >
        <Trash2 size={15} />
        Delete
      </button>

    </div>
  );
}

export default function DataTable({
  title,
  description,
  resource,
  columns,
  fields
}) {

  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [dialogError, setDialogError] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const singularTitle = title.slice(0, -1);

  // Retrieve database records

  const loadRecords = useCallback(async () => {

    try {

      setLoading(true);
      setError("");

      const data = await adminApi.getAll(resource);

      if (!Array.isArray(data)) {
        throw new Error("Invalid data received from the API.");
      }

      setRecords(data);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);
    }

  }, [resource]);

  useEffect(() => {

    loadRecords();

  }, [loadRecords]);

  // Open forms

  function openAdd() {

    setEditing(null);
    setDialogError("");
    setFormOpen(true);
  }

  function openEdit(record) {

    setEditing(record);
    setDialogError("");
    setFormOpen(true);
  }

  function openDelete(record) {

    setDialogError("");
    setDeleting(record);
  }

  // Create or update records

  async function handleSave(data) {

    try {

      setSaving(true);
      setDialogError("");

      if (editing) {

        await adminApi.update(
          resource,
          editing._id || editing.id,
          data
        );

      } else {

        await adminApi.create(resource, data);
      }

      setFormOpen(false);
      setEditing(null);

      await loadRecords();

    } catch (err) {

      setDialogError(err.message);

    } finally {

      setSaving(false);
    }
  }

  // Delete records

  async function handleDelete() {

    if (!deleting) return;

    try {

      setSaving(true);
      setDialogError("");

      await adminApi.remove(
        resource,
        deleting._id || deleting.id
      );

      setDeleting(null);

      await loadRecords();

    } catch (err) {

      setDialogError(err.message);

    } finally {

      setSaving(false);
    }
  }

  // Search records

  const filteredRecords = records.filter((record) =>
    columns.some((column) =>
      String(record[column.key] ?? "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  );

  return (
    <div className="space-y-6">

      {/* Page heading */}

      <div className="
        flex flex-wrap items-center
        justify-between gap-4
      ">

        <div>

          <h1 className="text-2xl sm:text-3xl font-serif font-bold">
            {title} Management
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            {description}
          </p>

        </div>

        <button
          onClick={openAdd}
          className="btn-pink flex items-center justify-center gap-2"
        >
          <Plus size={18} />
          Add {singularTitle}
        </button>

      </div>

      <section className="admin-card p-4 sm:p-6">

        {/* Table heading and search */}

        <div className="
          flex flex-col
          xl:flex-row xl:items-center
          xl:justify-between
          gap-4 mb-6
        ">

          <div>

            <h2 className="font-semibold text-xl">
              {title} ({records.length})
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Manage your portfolio {title.toLowerCase()}.
            </p>

          </div>

          <div className="flex items-center gap-3 w-full xl:w-auto">

            <div className="admin-search xl:w-72">

              <Search size={18} />

              <input
                type="search"
                placeholder={`Search ${title.toLowerCase()}...`}
                aria-label={`Search ${title.toLowerCase()}`}
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />

            </div>

            <button
              onClick={loadRecords}
              disabled={loading}
              className="btn-outline shrink-0"
              aria-label="Refresh records"
              title="Refresh"
            >
              <RefreshCw
                size={18}
                className={loading ? "animate-spin" : ""}
              />
            </button>

          </div>

        </div>

        {/* Error message */}

        {error && (
          <div
            role="alert"
            className="
              bg-red-50 border border-red-200
              rounded-lg p-3 mb-4
              text-red-600 text-sm
            "
          >
            {error}
          </div>
        )}

        {/* Loading and empty states */}

        {loading ? (

          <div className="text-center py-12 text-gray-500">
            Loading records...
          </div>

        ) : filteredRecords.length === 0 ? (

          <div className="text-center py-12 text-gray-500">
            No records found.
          </div>

        ) : (

          <>

            {/* Desktop table */}

            <div className="hidden md:block overflow-x-auto">

              <table className="w-full text-left text-sm">

                <thead className="bg-[#fff0f5] text-[#73374c]">

                  <tr>

                    {columns.map((column) => (

                      <th
                        key={column.key}
                        className="p-4 font-semibold"
                      >
                        {column.label}
                      </th>

                    ))}

                    <th className="p-4 font-semibold">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {filteredRecords.map((record) => (

                    <tr
                      key={record._id || record.id}
                      className="
                        border-b border-pink-100
                        hover:bg-[#fffafb]
                      "
                    >

                      {columns.map((column) => (

                        <td
                          key={column.key}
                          className="p-4 align-top"
                        >

                          <div className="max-w-xs break-words">

                            {String(record[column.key] ?? "—")}

                          </div>

                        </td>

                      ))}

                      <td className="p-4 align-top min-w-[180px]">

                        <RecordActions
                          onEdit={() => openEdit(record)}
                          onDelete={() => openDelete(record)}
                        />

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            {/* Mobile record cards */}

            <div className="md:hidden space-y-4">

              {filteredRecords.map((record) => (

                <div
                  key={record._id || record.id}
                  className="
                    border border-pink-100
                    rounded-xl p-4 space-y-3
                  "
                >

                  {columns.map((column) => (

                    <div key={column.key}>

                      <p className="text-xs text-[#986476]">
                        {column.label}
                      </p>

                      <p className="text-sm font-medium mt-1 break-words">
                        {String(record[column.key] ?? "—")}
                      </p>

                    </div>

                  ))}

                  <div className="border-t border-pink-100 pt-3">

                    <RecordActions
                      onEdit={() => openEdit(record)}
                      onDelete={() => openDelete(record)}
                    />

                  </div>

                </div>

              ))}

            </div>

          </>

        )}

        <p className="text-sm text-gray-500 mt-5">
          Showing {filteredRecords.length} of {records.length} records
        </p>

      </section>

      {/* Add and Edit dialog */}

      <CrudDialog
        open={formOpen}
        onOpenChange={(open) => {
          if (!saving) setFormOpen(open);
        }}
        title={`${editing ? "Edit" : "Add"} ${singularTitle}`}
        fields={fields}
        initialData={editing}
        onSave={handleSave}
        saving={saving}
        error={dialogError}
      />

      {/* Delete confirmation */}

      <Dialog.Root
        open={Boolean(deleting)}
        onOpenChange={(open) => {
          if (!open && !saving) {
            setDeleting(null);
          }
        }}
      >

        <Dialog.Portal>

          <Dialog.Overlay className="fixed inset-0 bg-black/40 z-50" />

          <Dialog.Content className="
            admin-dialog
            fixed z-[60]
            top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2
            bg-white rounded-2xl shadow-xl
            w-[92vw] max-w-md
            max-h-[90dvh] overflow-y-auto
            p-5 sm:p-7
          ">

            <div className="flex justify-between items-start">

              <div className="bg-red-50 p-3 rounded-xl">

                <AlertTriangle className="text-red-600" />

              </div>

              <Dialog.Close
                disabled={saving}
                aria-label="Close dialog"
              >
                <X size={20} />
              </Dialog.Close>

            </div>

            <Dialog.Title className="text-2xl font-serif font-bold mt-5">
              Delete {singularTitle}?
            </Dialog.Title>

            <Dialog.Description className="text-gray-500 text-sm mt-3">

              Are you sure you want to delete this record?
              This action cannot be undone.

            </Dialog.Description>

            {dialogError && (
              <p role="alert" className="text-sm text-red-600 mt-4">
                {dialogError}
              </p>
            )}

            <div className="flex flex-wrap justify-end gap-3 mt-7">

              <button
                className="btn-outline"
                disabled={saving}
                onClick={() => setDeleting(null)}
              >
                Cancel
              </button>

              <button
                disabled={saving}
                onClick={handleDelete}
                className="
                  bg-red-600 hover:bg-red-700
                  text-white px-4 py-2 rounded-lg
                "
              >
                {saving ? "Deleting..." : "Delete"}
              </button>

            </div>

          </Dialog.Content>

        </Dialog.Portal>

      </Dialog.Root>

    </div>
  );
}
