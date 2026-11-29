/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is the admin messages page component that allows administrators to view and manage incoming messages. It provides functionality for unlocking the message inbox, viewing message details, marking messages as read/unread, and deleting messages. The component fetches data from the admin API and handles errors gracefully.

*/
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Mail, MailOpen, Search, Trash2, RefreshCw, Inbox, Reply, X, LockKeyhole, LogOut } from "lucide-react";
import { adminApi } from "../../services/adminApi";

function formatDate(value) {
  if (!value) {
    return "";
  }

  return new Date(value).toLocaleString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [accessKey, setAccessKey] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const unreadCount = messages.filter(message => message.status === "unread").length;
  const readCount = messages.filter(message => message.status === "read").length;

  const filteredMessages = messages.filter(message => {
    const matchesFilter = filter === "all" || message.status === filter;
    const matchesSearch = [message.name, message.email, message.subject, message.message].some(value => String(value || "").toLowerCase().includes(search.toLowerCase().trim()));

    return matchesFilter && matchesSearch;
  });

  async function loadMessages() {
    setLoading(true);
    setError("");

    try {
      const result = await adminApi.getMessages(accessKey);
      setMessages(Array.isArray(result) ? result : []);
      setUnlocked(true);

    } catch (error) {
      setError(error.message);

      if (error.status === 401 || error.status === 403) {
        setUnlocked(false);
        setMessages([]);
        setSelected(null);
        setDeleting(null);
        setAccessKey("");
      }

    } finally {
      setLoading(false);
    }
  }

  async function handleUnlock(event) {
    event.preventDefault();
    await loadMessages();
  }

  function handleLock() {
    setUnlocked(false);
    setAccessKey("");
    setMessages([]);
    setSelected(null);
    setDeleting(null);
    setError("");
    setSearch("");
    setFilter("all");
  }

  async function changeStatus(message, status) {
    setSaving(true);
    setError("");

    try {
      const updated = await adminApi.updateMessageStatus(message.id, status, accessKey);

      setMessages(previous => previous.map(item => item.id === updated.id ? updated : item));
      setSelected(previous => previous?.id === updated.id ? updated : previous);

    } catch (error) {
      setError(error.message);

    } finally {
      setSaving(false);
    }
  }

  async function openMessage(message) {
    setSelected(message);

    if (message.status === "unread") {
      await changeStatus(message, "read");
    }
  }

  async function handleDelete() {
    if (!deleting) {
      return;
    }

    setSaving(true);
    setError("");

    try {
      await adminApi.deleteMessage(deleting.id, accessKey);

      setMessages(previous => previous.filter(message => message.id !== deleting.id));
      setSelected(previous => previous?.id === deleting.id ? null : previous);
      setDeleting(null);

    } catch (error) {
      setError(error.message);

    } finally {
      setSaving(false);
    }
  }

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md py-12">
        <form onSubmit={handleUnlock} className="admin-card p-8">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#fff0f5] text-[#cf5b82]">
            <LockKeyhole size={28} />
          </div>

          <h1 className="text-center text-2xl font-semibold">Private Messages</h1>
          <p className="mt-2 text-center text-sm text-[#986476]">Enter your administrator access key to view your inbox.</p>

          <div className="mt-6">
            <label htmlFor="message-key" className="text-sm font-medium">Access Key</label>
            <input id="message-key" type="password" value={accessKey} onChange={event => setAccessKey(event.target.value)} required autoComplete="off" disabled={loading} className="admin-input mt-2" placeholder="Enter your access key" />
          </div>

          {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}

          <button type="submit" disabled={loading || !accessKey} className="btn-pink mt-6 w-full">
            {loading ? "Unlocking..." : "Unlock Messages"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Messages</h1>
          <p className="mt-1 text-sm text-[#986476]">Manage inquiries received through your portfolio.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={loadMessages} disabled={loading || saving} className="btn-outline flex items-center gap-2">
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

          <button type="button" onClick={handleLock} disabled={loading || saving} className="btn-outline flex items-center gap-2">
            <LogOut size={16} />
            Lock Inbox
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="admin-card flex items-center gap-4 p-5">
          <div className="rounded-xl bg-[#fff0f5] p-3 text-[#cf5b82]">
            <Inbox size={24} />
          </div>
          <div>
            <p className="text-sm text-[#986476]">Total Messages</p>
            <p className="mt-1 text-3xl font-semibold">{messages.length}</p>
          </div>
        </div>

        <div className="admin-card flex items-center gap-4 p-5">
          <div className="rounded-xl bg-[#fff0f5] p-3 text-[#cf5b82]">
            <Mail size={24} />
          </div>
          <div>
            <p className="text-sm text-[#986476]">Unread Messages</p>
            <p className="mt-1 text-3xl font-semibold">{unreadCount}</p>
          </div>
        </div>

        <div className="admin-card flex items-center gap-4 p-5">
          <div className="rounded-xl bg-[#fff0f5] p-3 text-[#cf5b82]">
            <MailOpen size={24} />
          </div>
          <div>
            <p className="text-sm text-[#986476]">Read Messages</p>
            <p className="mt-1 text-3xl font-semibold">{readCount}</p>
          </div>
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="admin-card overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-pink-100 p-5 sm:flex-row">
          <div className="admin-search flex-1">
            <Search size={18} className="text-[#986476]" />
            <input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search messages..." aria-label="Search messages" />
          </div>

          <select value={filter} onChange={event => setFilter(event.target.value)} className="admin-input sm:max-w-[180px]" aria-label="Filter messages">
            <option value="all">All Messages</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
        </div>

        {loading ? (
          <div className="space-y-4 p-5">
            {[1, 2, 3].map(item => (
              <div key={item} className="h-24 animate-pulse rounded-xl bg-[#fff0f5]" />
            ))}
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <Inbox size={48} className="text-[#e4b4c5]" />
            <h3 className="mt-4 text-lg font-semibold">No messages found</h3>
            <p className="mt-2 text-sm text-[#986476]">Messages matching your selected filter will appear here.</p>
          </div>
        ) : (
          <div className="divide-y divide-pink-100">
            {filteredMessages.map(message => (
              <div key={message.id} className={`flex items-start gap-4 p-5 transition-colors hover:bg-[#fff0f5] ${message.status === "unread" ? "bg-[#fffafb]" : "bg-white"}`}>
                <button type="button" onClick={() => openMessage(message)} disabled={saving} className="flex min-w-0 flex-1 items-start gap-4 text-left">
                  <div className="hidden shrink-0 rounded-xl bg-[#fff0f5] p-3 text-[#cf5b82] sm:block">
                    {message.status === "unread" ? <Mail size={22} /> : <MailOpen size={22} />}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="break-words font-semibold">{message.name}</p>

                      {message.status === "unread" && (
                        <span className="rounded-full bg-[#fce3eb] px-2 py-1 text-xs font-medium text-[#b9446d]">New</span>
                      )}
                    </div>

                    <p className="mt-1 break-all text-xs text-[#986476]">{message.email}</p>
                    <p className={`mt-2 break-words text-sm ${message.status === "unread" ? "font-semibold" : "font-medium"}`}>{message.subject}</p>
                    <p className="mt-1 truncate text-sm text-[#986476]">{message.message}</p>
                    <p className="mt-3 text-xs text-[#986476]">{formatDate(message.createdAt)}</p>
                  </div>
                </button>

                <button type="button" onClick={() => setDeleting(message)} disabled={saving} className="shrink-0 rounded-lg p-2 text-red-500 hover:bg-red-50" aria-label={`Delete message from ${message.name}`}>
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="border-t border-pink-100 px-5 py-3 text-sm text-[#986476]">
          Showing {filteredMessages.length} of {messages.length} messages
        </div>
      </div>

      <Dialog.Root open={Boolean(selected)} onOpenChange={open => { if (!open && !saving) setSelected(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/30" />

          <Dialog.Content className="admin-dialog fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl bg-white p-6 shadow-xl sm:p-8">
            {selected && (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <Dialog.Title className="break-words text-2xl font-semibold">{selected.subject}</Dialog.Title>
                    <Dialog.Description className="mt-1 text-sm text-[#986476]">Message received {formatDate(selected.createdAt)}</Dialog.Description>
                  </div>

                  <Dialog.Close disabled={saving} className="rounded-lg p-2 hover:bg-[#fff0f5]" aria-label="Close message">
                    <X size={20} />
                  </Dialog.Close>
                </div>

                <div className="mt-6 rounded-2xl bg-[#fff0f5] p-4">
                  <p className="text-sm text-[#986476]">From</p>
                  <p className="mt-1 break-words font-semibold">{selected.name}</p>
                  <p className="mt-1 break-all text-sm text-[#986476]">{selected.email}</p>
                </div>

                <div className="mt-6">
                  <h3 className="font-semibold">Message</h3>
                  <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7">{selected.message}</p>
                </div>

                {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}

                <div className="mt-8 flex flex-wrap gap-3 border-t border-pink-100 pt-5">
                  <a href={`mailto:${encodeURIComponent(selected.email)}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`} className="btn-pink inline-flex items-center gap-2">
                    <Reply size={16} />
                    Reply by Email
                  </a>

                  <button type="button" disabled={saving} onClick={() => changeStatus(selected, selected.status === "read" ? "unread" : "read")} className="btn-outline flex items-center gap-2">
                    {selected.status === "read" ? <Mail size={16} /> : <MailOpen size={16} />}
                    {selected.status === "read" ? "Mark as Unread" : "Mark as Read"}
                  </button>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root open={Boolean(deleting)} onOpenChange={open => { if (!open && !saving) setDeleting(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/30" />

          <Dialog.Content className="admin-dialog fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
              <Trash2 size={24} />
            </div>

            <Dialog.Title className="text-xl font-semibold">Delete Message</Dialog.Title>
            <Dialog.Description className="mt-2 break-words text-sm leading-6 text-[#986476]">
              Are you sure you want to delete the message from {deleting?.name}? This action cannot be undone.
            </Dialog.Description>

            {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}

            <div className="mt-6 flex justify-end gap-3">
              <Dialog.Close disabled={saving} className="btn-outline">Cancel</Dialog.Close>

              <button type="button" onClick={handleDelete} disabled={saving} className="rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50">
                {saving ? "Deleting..." : "Delete Message"}
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}