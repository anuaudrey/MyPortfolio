
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Save } from "lucide-react";

export default function CrudDialog({
  open,
  onOpenChange,
  title,
  fields,
  initialData,
  onSave,
  saving,
  error
}) {

  const [formData, setFormData] = useState({});

  useEffect(() => {

    if (open) {

      const values = {};

      fields.forEach((field) => {

        values[field.name] =
          initialData?.[field.name] ?? "";

      });

      setFormData(values);
    }

  }, [open, initialData, fields]);

  function handleChange(event) {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  async function handleSubmit(event) {

    event.preventDefault();

    await onSave(formData);
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={onOpenChange}
    >

      <Dialog.Portal>

        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-50" />

        <Dialog.Content className="
          admin-dialog
          fixed z-[60]
          top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          bg-white rounded-2xl shadow-xl
          w-[94vw] max-w-lg
          max-h-[90dvh] overflow-y-auto
        ">

          {/* Dialog header */}

          <div className="
            sticky top-0 z-10
            bg-white
            border-b border-pink-100
            p-5 sm:p-6
          ">

            <div className="flex items-center justify-between gap-3">

              <Dialog.Title className="text-2xl font-serif font-bold">
                {title}
              </Dialog.Title>

              <Dialog.Close
                disabled={saving}
                aria-label="Close form"
                className="p-2 rounded-lg hover:bg-pink-100"
              >
                <X size={22} />
              </Dialog.Close>

            </div>

            <Dialog.Description className="text-sm text-gray-500 mt-2">

              Complete the fields below and save your changes.

            </Dialog.Description>

          </div>

          {/* Form */}

          <form
            onSubmit={handleSubmit}
            className="p-5 sm:p-6 space-y-5"
          >

            {fields.map((field) => (

              <div key={field.name}>

                <label
                  htmlFor={`crud-${field.name}`}
                  className="block text-sm font-medium mb-2"
                >

                  {field.label}

                  {field.required && (
                    <span className="text-[#cf5b82] ml-1">*</span>
                  )}

                </label>

                {field.type === "textarea" ? (

                  <textarea
                    id={`crud-${field.name}`}
                    name={field.name}
                    value={formData[field.name] ?? ""}
                    onChange={handleChange}
                    required={field.required}
                    disabled={saving}
                    rows={4}
                    className="admin-input"
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                  />

                ) : field.type === "select" ? (

                  <select
                    id={`crud-${field.name}`}
                    name={field.name}
                    value={formData[field.name] ?? ""}
                    onChange={handleChange}
                    required={field.required}
                    disabled={saving}
                    className="admin-input"
                  >

                    <option value="">
                      Select an option
                    </option>

                    {field.options?.map((option) => (

                      <option key={option} value={option}>
                        {option}
                      </option>

                    ))}

                  </select>

                ) : (

                  <input
                    id={`crud-${field.name}`}
                    name={field.name}
                    type={field.type || "text"}
                    value={formData[field.name] ?? ""}
                    onChange={handleChange}
                    required={field.required}
                    disabled={saving}
                    className="admin-input"
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                  />

                )}

              </div>

            ))}

            {/* API errors */}

            {error && (

              <div
                role="alert"
                className="
                  rounded-lg bg-red-50
                  border border-red-200
                  text-red-600 p-3 text-sm
                "
              >
                {error}
              </div>

            )}

            {/* Form buttons */}

            <div className="
              flex flex-wrap justify-end gap-3
              pt-5 border-t border-pink-100
            ">

              <button
                type="button"
                className="btn-outline"
                disabled={saving}
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn-pink flex items-center gap-2"
                disabled={saving}
              >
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
