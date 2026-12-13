/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is a reusable data table component for the admin dashboard. It displays records from a specified resource in a tabular format, with support for searching, adding, editing, and deleting records. The component handles loading states, error messages, and responsive design for both desktop and mobile views. It also integrates with the centralized portfolio data for fetching and managing records.
 */import { useCallback, useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Plus, Search, Pencil, Trash2, X, AlertTriangle, RefreshCw, ImageOff, UsersRound, ShieldCheck } from "lucide-react";
import { usePortfolio } from "../../data/PortfolioData";
import { useAuth } from "../../context/AuthContext";
import CrudDialog from "./CrudDialog";

function getRecordId(record) {
  return record?._id || record?.id;
}

function getFullName(record) {
  return `${record?.firstname || ""} ${record?.lastname || ""}`.trim();
}

function RecordActions({ onEdit, onDelete, disabled }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={onEdit} disabled={disabled} className="btn-outline flex items-center gap-2">
        <Pencil size={15} />
        Edit
      </button>

      <button type="button" onClick={onDelete} disabled={disabled} className="flex items-center gap-2 border border-red-200 text-red-600 rounded-lg px-3 py-2 text-sm hover:bg-red-50 transition-colors disabled:opacity-50">
        <Trash2 size={15} />
        Delete
      </button>
    </div>
  );
}

function RecordImage({ value, title }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [value]);

  if (!value || failed) {
    return (
      <div className="w-24 h-16 rounded-lg bg-[#fff0f5] flex items-center justify-center">
        <ImageOff size={22} className="text-[#986476]" />
      </div>
    );
  }

  return (
    <img src={value} alt={title || "Record image"} onError={() => setFailed(true)} className="w-24 h-16 rounded-lg object-cover border border-pink-100" />
  );
}

function UserIdentity({ record, currentUser }) {
  const initials = `${record.firstname?.charAt(0) || ""}${record.lastname?.charAt(0) || ""}`.toUpperCase();
  const isCurrentUser = getRecordId(currentUser) === getRecordId(record);

  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fce3eb] text-sm font-semibold text-[#b9446d]">
        {initials || "U"}
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold text-[#35232d]">
            {getFullName(record) || "Unnamed User"}
          </p>

          {isCurrentUser && (
            <span className="rounded-full bg-[#fff0f5] px-2 py-0.5 text-xs font-medium text-[#b9446d]">
              You
            </span>
          )}
        </div>

        <p className="mt-1 break-all text-xs text-[#986476]">
          {record.email}
        </p>
      </div>
    </div>
  );
}

function UserStatistics({ count, user, loading }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="admin-card flex items-center gap-4 p-5">
        <div className="shrink-0 rounded-2xl bg-[#fff0f5] p-4">
          <UsersRound size={26} className="text-[#cf5b82]" />
        </div>

        <div>
          <p className="text-sm text-[#986476]">Total Users</p>

          <h2 className="mt-1 text-3xl font-bold text-[#35232d]">
            {loading ? "—" : count}
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Registered portfolio accounts
          </p>
        </div>
      </div>

      <div className="admin-card flex items-center gap-4 p-5">
        <div className="shrink-0 rounded-2xl bg-[#fff0f5] p-4">
          <ShieldCheck size={26} className="text-[#cf5b82]" />
        </div>

        <div className="min-w-0">
          <p className="text-sm text-[#986476]">Signed in as</p>

          <h2 className="mt-1 break-words text-xl font-semibold text-[#35232d]">
            {getFullName(user) || "Authenticated User"}
          </h2>

          <p className="mt-1 break-all text-xs text-gray-500">
            {user?.email}
          </p>
        </div>
      </div>
    </div>
  );
}

function RecordValue({ column, record, currentUser }) {
  const value = record[column.key];

  if (column.type === "user") {
    return <UserIdentity record={record} currentUser={currentUser} />;
  }

  if (column.type === "image") {
    return <RecordImage value={value} title={record.title} />;
  }

  if (column.type === "date") {
    if (!value) return <span>—</span>;

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return <span>—</span>;
    }

    return (
      <span>
        {date.toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })}
      </span>
    );
  }

  if (column.type === "tags") {
    const tags = Array.isArray(value) ? value : typeof value === "string" ? value.split(",").map(tag => tag.trim()).filter(Boolean) : [];

    if (!tags.length) return <span>—</span>;

    return (
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag, index) => (
          <span key={`${tag}-${index}`} className="rounded-full bg-[#fff0f5] text-[#b9446d] px-2.5 py-1 text-xs">
            {tag}
          </span>
        ))}
      </div>
    );
  }

  return (
    <span className="whitespace-pre-line">
      {value === undefined || value === null || value === "" ? "—" : Array.isArray(value) ? value.join(", ") : String(value)}
    </span>
  );
}

export default function DataTable({ title, description, resource, columns, fields }) {
  const portfolio = usePortfolio();
  const { fetchResource, addRecord, updateRecord, deleteRecord } = portfolio;
  const { user, logout, refreshUser } = useAuth();

  const records = Array.isArray(portfolio[resource]) ? portfolio[resource] : [];
  const loading = portfolio.loading[resource];
  const error = portfolio.errors[resource];

  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);
  const [dialogError, setDialogError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const singularTitle = title.slice(0, -1);
  const isUsersResource = resource === "users";
  const isDeletingSelf = isUsersResource && deleting && getRecordId(deleting) === getRecordId(user);

  const loadRecords = useCallback(async () => {
    await fetchResource(resource).catch(() => {});
  }, [fetchResource, resource]);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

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

  async function handleSave(data) {
    try {
      setSaving(true);
      setDialogError("");

      const isEditingSelf = isUsersResource && editing && getRecordId(editing) === getRecordId(user);
      const passwordChanged = isUsersResource && typeof data.password === "string" && data.password.length > 0;

      if (editing) {
        await updateRecord(resource, getRecordId(editing), data);
      } else {
        await addRecord(resource, data);
      }

      setFormOpen(false);
      setEditing(null);

      if (isEditingSelf) {
        if (passwordChanged) {
          logout();
          return;
        }

        await refreshUser().catch(() => {});
      }
    } catch (err) {
      setDialogError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleting) return;

    try {
      setSaving(true);
      setDialogError("");

      await deleteRecord(resource, getRecordId(deleting));

      setDeleting(null);

      if (isDeletingSelf) {
        logout();
      }
    } catch (err) {
      setDialogError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const normalizedSearch = search.trim().toLowerCase();

  const filteredRecords = records.filter(record =>
    columns.some(column => {
      if (column.type === "image") return false;

      const keys = column.searchKeys || [column.key];

      return keys.map(key => String(record[key] ?? "")).join(" ").toLowerCase().includes(normalizedSearch);
    })
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold">
            {title} Management
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            {description}
          </p>
        </div>

        <button type="button" onClick={openAdd} disabled={saving} className="btn-pink flex items-center justify-center gap-2">
          <Plus size={18} />
          Add {singularTitle}
        </button>
      </div>

      {isUsersResource && (
        <UserStatistics count={records.length} user={user} loading={loading || Boolean(error)} />
      )}

      <section className="admin-card p-4 sm:p-6">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-6">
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

              <input type="search" placeholder={`Search ${title.toLowerCase()}...`} aria-label={`Search ${title.toLowerCase()}`} value={search} onChange={event => setSearch(event.target.value)} />
            </div>

            <button type="button" onClick={loadRecords} disabled={loading || saving} className="btn-outline shrink-0" aria-label="Refresh records" title="Refresh">
              <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
            </button>
          </div>
        </div>

        {error && (
          <div role="alert" className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4 text-red-600 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12 text-gray-500">
            Loading records...
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            {error ? "Unable to retrieve records." : "No records found."}
          </div>
        ) : (
          <>
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#fff0f5] text-[#73374c]">
                  <tr>
                    {columns.map(column => (
                      <th key={column.key} className="p-4 font-semibold">
                        {column.label}
                      </th>
                    ))}

                    <th className="p-4 font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredRecords.map(record => (
                    <tr key={getRecordId(record)} className="border-b border-pink-100 hover:bg-[#fffafb]">
                      {columns.map(column => (
                        <td key={column.key} className={`p-4 ${isUsersResource ? "align-middle" : "align-top"}`}>
                          <div className="max-w-xs break-words">
                            <RecordValue column={column} record={record} currentUser={user} />
                          </div>
                        </td>
                      ))}

                      <td className={`p-4 min-w-[180px] ${isUsersResource ? "align-middle" : "align-top"}`}>
                        <RecordActions onEdit={() => openEdit(record)} onDelete={() => openDelete(record)} disabled={saving} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="md:hidden space-y-4">
              {filteredRecords.map(record => (
                <div key={getRecordId(record)} className="border border-pink-100 rounded-xl p-4 space-y-3">
                  {columns.map(column => (
                    <div key={column.key}>
                      {column.type !== "user" && (
                        <p className="text-xs text-[#986476]">
                          {column.label}
                        </p>
                      )}

                      <div className="text-sm font-medium mt-1 break-words">
                        <RecordValue column={column} record={record} currentUser={user} />
                      </div>
                    </div>
                  ))}

                  <div className="border-t border-pink-100 pt-3">
                    <RecordActions onEdit={() => openEdit(record)} onDelete={() => openDelete(record)} disabled={saving} />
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

      <CrudDialog open={formOpen} onOpenChange={open => {
        if (!saving) setFormOpen(open);
      }} title={`${editing ? "Edit" : "Add"} ${singularTitle}`} fields={fields} initialData={editing} onSave={handleSave} saving={saving} error={dialogError} />

      <Dialog.Root open={Boolean(deleting)} onOpenChange={open => {
        if (!open && !saving) {
          setDeleting(null);
        }
      }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/40 z-50" />

          <Dialog.Content className="admin-dialog fixed z-[60] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-xl w-[92vw] max-w-md max-h-[90dvh] overflow-y-auto p-5 sm:p-7">
            <div className="flex justify-between items-start">
              <div className="bg-red-50 p-3 rounded-xl">
                <AlertTriangle className="text-red-600" />
              </div>

              <Dialog.Close disabled={saving} aria-label="Close dialog">
                <X size={20} />
              </Dialog.Close>
            </div>

            <Dialog.Title className="text-2xl font-serif font-bold mt-5">
              Delete {singularTitle}?
            </Dialog.Title>

            <Dialog.Description className="text-gray-500 text-sm mt-3">
              {isUsersResource ? `Are you sure you want to delete ${getFullName(deleting)}'s account?` : "Are you sure you want to delete this record?"} This action cannot be undone.
            </Dialog.Description>

            {isDeletingSelf && (
              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                You are deleting your own account. You will be signed out immediately after deletion.
              </div>
            )}

            {dialogError && (
              <p role="alert" className="text-sm text-red-600 mt-4">
                {dialogError}
              </p>
            )}

            <div className="flex flex-wrap justify-end gap-3 mt-7">
              <button type="button" className="btn-outline" disabled={saving} onClick={() => setDeleting(null)}>
                Cancel
              </button>

              <button type="button" disabled={saving} onClick={handleDelete} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg disabled:opacity-50">
                {saving ? "Deleting..." : "Delete"}
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}