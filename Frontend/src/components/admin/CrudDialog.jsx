/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is a reusable CRUD dialog component for the admin dashboard. It provides a form interface for creating, reading, updating, and deleting records. The component supports various field types, including text, textarea, select, date, image, and tags. It handles form state management, validation, and submission, and displays error messages when necessary. The dialog is designed to be responsive and user-friendly.
 */import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Save, Plus, ImagePlus, Trash2, Eye, EyeOff, LockKeyhole } from "lucide-react";

function formatInputDate(value) {
  if (!value) return "";

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

function normalizeTags(value) {
  if (Array.isArray(value)) {
    return value.filter(item => typeof item === "string").map(item => item.trim()).filter(Boolean);
  }

  if (typeof value === "string") {
    return value.split(",").map(item => item.trim()).filter(Boolean);
  }

  return [];
}

function isFieldRequired(field, isEditing, formData) {
  return Boolean(field.required || (!isEditing && field.requiredOnCreate) || (field.confirmWith && formData[field.confirmWith]));
}

function getFieldLabel(field, isEditing) {
  if (isEditing && field.name === "password") return "New Password";
  if (isEditing && field.name === "confirmPassword") return "Confirm New Password";

  return field.label;
}

function PasswordField({ field, value, onChange, disabled, required, label }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input id={`crud-${field.name}`} name={field.name} type={visible ? "text" : "password"} value={value ?? ""} onChange={onChange} required={required} disabled={disabled} autoComplete={field.autoComplete || "new-password"} className="admin-input admin-password-input" placeholder={`Enter ${label.toLowerCase()}`} />

      <button type="button" onClick={() => setVisible(previous => !previous)} disabled={disabled} aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`} className="admin-password-toggle">
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}

function ImageField({ field, currentImage, file, removed, onChange, onRemove, disabled }) {
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const imageSource = file ? preview : removed ? "" : currentImage;

  return (
    <div className="space-y-3">
      {imageSource ? (
        <div className="relative overflow-hidden rounded-xl border border-pink-100 bg-[#fff0f5]">
          <img src={imageSource} alt="Image preview" className="w-full h-48 object-contain" />

          <button type="button" onClick={onRemove} disabled={disabled} aria-label="Remove image" className="absolute top-3 right-3 rounded-lg bg-white p-2 text-red-600 shadow hover:bg-red-50">
            <Trash2 size={18} />
          </button>
        </div>
      ) : (
        <label htmlFor={`crud-${field.name}`} className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-pink-200 bg-[#fffafb] p-8 cursor-pointer hover:bg-[#fff0f5] transition-colors">
          <ImagePlus size={36} className="text-[#cf5b82]" />

          <span className="text-sm font-medium text-[#b9446d]">
            Click to upload an image
          </span>

          <span className="text-xs text-gray-500 text-center">
            JPG, PNG or WebP. Maximum 5 MB.
          </span>
        </label>
      )}

      <input id={`crud-${field.name}`} type="file" accept="image/jpeg,image/png,image/webp" disabled={disabled} className="sr-only" onChange={event => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) onChange(selectedFile);
        event.target.value = "";
      }} />

      {imageSource && (
        <label htmlFor={`crud-${field.name}`} className="btn-outline inline-flex items-center gap-2 cursor-pointer">
          <ImagePlus size={16} />
          Replace Image
        </label>
      )}

      {file && (
        <p className="text-xs text-gray-500 break-all">
          {file.name}
        </p>
      )}
    </div>
  );
}

function TagsField({ field, values, onChange, disabled }) {
  const [input, setInput] = useState("");

  function addTags() {
    const newTags = input.split(",").map(tag => tag.trim()).filter(Boolean);

    if (!newTags.length) return;

    const combined = [...values];

    newTags.forEach(tag => {
      if (!combined.some(existing => existing.toLowerCase() === tag.toLowerCase())) {
        combined.push(tag);
      }
    });

    onChange(combined);
    setInput("");
  }

  function removeTag(index) {
    onChange(values.filter((_, currentIndex) => currentIndex !== index));
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <input id={`crud-${field.name}`} type="text" value={input} disabled={disabled} onChange={event => setInput(event.target.value)} onKeyDown={event => {
          if (event.key === "Enter" || event.key === ",") {
            event.preventDefault();
            addTags();
          }
        }} onBlur={addTags} className="admin-input flex-1" placeholder={`Enter ${field.label.toLowerCase()}`} />

        <button type="button" onClick={addTags} disabled={disabled || !input.trim()} aria-label="Add technology" className="btn-pink shrink-0">
          <Plus size={18} />
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {values.map((tag, index) => (
          <span key={`${tag}-${index}`} className="inline-flex items-center gap-2 rounded-full bg-[#fff0f5] text-[#b9446d] px-3 py-1.5 text-sm">
            {tag}

            <button type="button" onClick={() => removeTag(index)} disabled={disabled} aria-label={`Remove ${tag}`} className="hover:text-red-600">
              <X size={14} />
            </button>
          </span>
        ))}
      </div>

      <p className="text-xs text-gray-500">
        Press Enter or click + to add a technology.
      </p>
    </div>
  );
}

export default function CrudDialog({ open, onOpenChange, title, fields, initialData, onSave, saving, error }) {
  const [formData, setFormData] = useState({});
  const [files, setFiles] = useState({});
  const [removedImages, setRemovedImages] = useState({});
  const [localError, setLocalError] = useState("");

  const isEditing = Boolean(initialData);
  const hasPasswordField = fields.some(field => field.type === "password");
  const firstPasswordField = fields.find(field => field.type === "password")?.name;

  useEffect(() => {
    if (!open) {
      setFormData({});
      setFiles({});
      setRemovedImages({});
      setLocalError("");
      return;
    }

    const values = {};

    fields.forEach(field => {
      const value = initialData?.[field.name];

      if (field.type === "password") {
        values[field.name] = "";
      } else if (field.type === "date") {
        values[field.name] = formatInputDate(value);
      } else if (field.type === "tags") {
        values[field.name] = normalizeTags(value);
      } else {
        values[field.name] = value ?? "";
      }
    });

    setFormData(values);
    setFiles({});
    setRemovedImages({});
    setLocalError("");
  }, [open, initialData, fields]);

  function updateField(name, value) {
    setFormData(previous => ({ ...previous, [name]: value }));
    setLocalError("");
  }

  function handleChange(event) {
    const { name, value } = event.target;
    updateField(name, value);
  }

  function handleImageChange(name, file) {
    setLocalError("");

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setLocalError("Only JPG, PNG and WebP images are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setLocalError("The image must not exceed 5 MB.");
      return;
    }

    if (file.size === 0) {
      setLocalError("The selected image is empty.");
      return;
    }

    setFiles(previous => ({ ...previous, [name]: file }));
    setRemovedImages(previous => ({ ...previous, [name]: false }));
  }

  function handleRemoveImage(name) {
    setFiles(previous => ({ ...previous, [name]: null }));
    setRemovedImages(previous => ({ ...previous, [name]: true }));
    setLocalError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (saving) return;

    setLocalError("");

    for (const field of fields) {
      const value = formData[field.name];
      const required = isFieldRequired(field, isEditing, formData);
      const label = getFieldLabel(field, isEditing);

      if (field.type === "password") {
        if (required && !String(value ?? "").trim()) {
          setLocalError(`${label} is required.`);
          return;
        }

        if (field.confirmWith && (value || formData[field.confirmWith])) {
          if (value !== formData[field.confirmWith]) {
            setLocalError("Passwords do not match.");
            return;
          }
        }

        if (!field.confirmWith && value) {
          if (!value.trim()) {
            setLocalError("Password cannot contain only spaces.");
            return;
          }

          if (value.length < (field.minLength || 8)) {
            setLocalError(`Password must contain at least ${field.minLength || 8} characters.`);
            return;
          }

          if (new TextEncoder().encode(value).length > 72) {
            setLocalError("Password exceeds the maximum allowed length.");
            return;
          }
        }

        continue;
      }

      if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        setLocalError("Please enter a valid email address.");
        return;
      }

      if (field.maxLength && typeof value === "string" && value.length > field.maxLength) {
        setLocalError(`${label} exceeds the maximum allowed length.`);
        return;
      }

      if (!required) continue;

      if (field.type === "image") {
        if (!files[field.name] && (!value || removedImages[field.name])) {
          setLocalError(`${label} is required.`);
          return;
        }
      } else if (field.type === "tags") {
        if (!Array.isArray(value) || value.length === 0) {
          setLocalError(`${label} is required.`);
          return;
        }
      } else if (!String(value ?? "").trim()) {
        setLocalError(`${label} is required.`);
        return;
      }
    }

    const hasImageField = fields.some(field => field.type === "image");

    if (hasImageField) {
      const payload = new FormData();

      fields.forEach(field => {
        if (field.submit === false) return;

        const value = formData[field.name];

        if (field.type === "password" && !value) return;

        if (field.type === "image") {
          if (files[field.name]) {
            payload.append(field.name, files[field.name]);
          } else if (removedImages[field.name]) {
            const removeField = field.removeField || `remove${field.name.charAt(0).toUpperCase()}${field.name.slice(1)}`;
            payload.append(removeField, "true");
          }
        } else if (field.type === "tags") {
          payload.append(field.name, JSON.stringify(value || []));
        } else {
          payload.append(field.name, value ?? "");
        }
      });

      await onSave(payload);
    } else {
      const payload = {};

      fields.forEach(field => {
        if (field.submit === false) return;

        const value = formData[field.name];

        if (field.type === "password" && !value) return;

        if (field.type === "email") {
          payload[field.name] = String(value ?? "").trim().toLowerCase();
        } else if (field.name === "firstname" || field.name === "lastname") {
          payload[field.name] = String(value ?? "").trim();
        } else {
          payload[field.name] = value;
        }
      });

      await onSave(payload);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-50" />

        <Dialog.Content className="admin-dialog fixed z-[60] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-xl w-[94vw] max-w-lg max-h-[90dvh] overflow-y-auto">
          <div className="sticky top-0 z-10 bg-white border-b border-pink-100 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <Dialog.Title className="text-2xl font-serif font-bold">
                {title}
              </Dialog.Title>

              <Dialog.Close disabled={saving} aria-label="Close form" className="p-2 rounded-lg hover:bg-pink-100">
                <X size={22} />
              </Dialog.Close>
            </div>

            <Dialog.Description className="text-sm text-gray-500 mt-2">
              Complete the fields below and save your changes.
            </Dialog.Description>
          </div>

          <form onSubmit={handleSubmit} noValidate className={`p-5 sm:p-6 ${hasPasswordField ? "grid grid-cols-1 gap-5 sm:grid-cols-2" : "space-y-5"}`}>
            {fields.map(field => {
              const required = isFieldRequired(field, isEditing, formData);
              const label = getFieldLabel(field, isEditing);
              const halfWidth = hasPasswordField && ["firstname", "lastname"].includes(field.name);

              return (
                <div key={field.name} className={hasPasswordField && !halfWidth ? "sm:col-span-2" : ""}>
                  {field.name === firstPasswordField && (
                    <div className="mb-5 border-t border-pink-100 pt-5">
                      <div className="flex items-center gap-2">
                        <LockKeyhole size={18} className="text-[#cf5b82]" />

                        <h3 className="font-semibold text-[#35232d]">
                          Account Security
                        </h3>
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-[#986476]">
                        {isEditing ? "Leave the password fields blank to keep the existing password." : "Create a secure password for this account."}
                      </p>
                    </div>
                  )}

                  <label htmlFor={`crud-${field.name}`} className="block text-sm font-medium mb-2">
                    {label}

                    {required && (
                      <span className="text-[#cf5b82] ml-1">*</span>
                    )}
                  </label>

                  {field.type === "password" ? (
                    <>
                      <PasswordField key={`${field.name}-${getFieldLabel(field, isEditing)}`} field={field} value={formData[field.name]} onChange={handleChange} disabled={saving} required={required} label={label} />

                      {!field.confirmWith && (
                        <p className="mt-2 text-xs text-[#986476]">
                          Use at least {field.minLength || 8} characters.
                        </p>
                      )}

                      {field.confirmWith && formData[field.name] && (
                        <p className={`mt-2 text-xs ${formData[field.name] === formData[field.confirmWith] ? "text-green-600" : "text-red-600"}`}>
                          {formData[field.name] === formData[field.confirmWith] ? "Passwords match." : "Passwords do not match."}
                        </p>
                      )}
                    </>
                  ) : field.type === "image" ? (
                    <ImageField field={field} currentImage={formData[field.name]} file={files[field.name]} removed={removedImages[field.name]} onChange={file => handleImageChange(field.name, file)} onRemove={() => handleRemoveImage(field.name)} disabled={saving} />
                  ) : field.type === "tags" ? (
                    <TagsField key={`${field.name}-${initialData?.id || initialData?._id || "new"}`} field={field} values={formData[field.name] || []} onChange={value => updateField(field.name, value)} disabled={saving} />
                  ) : field.type === "textarea" ? (
                    <textarea id={`crud-${field.name}`} name={field.name} value={formData[field.name] ?? ""} onChange={handleChange} required={required} disabled={saving} rows={4} maxLength={field.maxLength} className="admin-input" placeholder={`Enter ${label.toLowerCase()}`} />
                  ) : field.type === "select" ? (
                    <select id={`crud-${field.name}`} name={field.name} value={formData[field.name] ?? ""} onChange={handleChange} required={required} disabled={saving} className="admin-input">
                      <option value="">Select an option</option>

                      {field.options?.map(option => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input id={`crud-${field.name}`} name={field.name} type={field.type || "text"} value={formData[field.name] ?? ""} onChange={handleChange} required={required} disabled={saving} maxLength={field.maxLength} autoComplete={field.autoComplete} className="admin-input" placeholder={`Enter ${label.toLowerCase()}`} />
                  )}
                </div>
              );
            })}

            {(localError || error) && (
              <div role="alert" className="rounded-lg bg-red-50 border border-red-200 text-red-600 p-3 text-sm sm:col-span-2">
                {localError || error}
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-3 pt-5 border-t border-pink-100 sm:col-span-2">
              <button type="button" className="btn-outline" disabled={saving} onClick={() => onOpenChange(false)}>
                Cancel
              </button>

              <button type="submit" className="btn-pink flex items-center gap-2" disabled={saving}>
                <Save size={17} />
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}