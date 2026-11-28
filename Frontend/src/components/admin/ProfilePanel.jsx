import { useState, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";

import {
  X,
  Camera,
  UserRound,
  FileText,
  FilePenLine,
  Upload,
  Download,
  Trash2,
  Save,
  ExternalLink,
  Link
} from "lucide-react";

import {
  usePortfolio,
  emptyProfile
} from "../../data/PortfolioData";

// ==========================================
// REUSABLE FORM FIELD
// ==========================================

function ProfileField({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  multiline = false,
  required = false,
  description
}) {
  return (
    <div className="space-y-2">

      <label
        htmlFor={`profile-${name}`}
        className="block text-sm font-medium text-[#35232d]"
      >
        {label}

        {required && (
          <span className="text-red-500"> *</span>
        )}
      </label>

      {multiline ? (
        <textarea
          id={`profile-${name}`}
          name={name}
          value={value || ""}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={4}
          className="admin-input resize-y"
        />
      ) : (
        <input
          id={`profile-${name}`}
          type={type}
          name={name}
          value={value || ""}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="admin-input"
        />
      )}

      {description && (
        <p className="text-xs text-[#986476]">
          {description}
        </p>
      )}

    </div>
  );
}

// ==========================================
// REUSABLE PROFILE SECTION
// ==========================================

function ProfileSection({ title, icon: Icon, children }) {
  return (
    <section className="admin-card p-4 sm:p-5 space-y-5">

      <div className="flex items-center gap-3 border-b border-pink-100 pb-3">

        <div className="p-2 rounded-lg bg-[#fff0f5]">
          <Icon
            size={19}
            className="text-[#cf5b82]"
          />
        </div>

        <h3 className="font-semibold text-[#35232d]">
          {title}
        </h3>

      </div>

      {children}

    </section>
  );
}

// ==========================================
// PROFILE PANEL COMPONENT
// ==========================================

export default function ProfilePanel({
  open,
  onOpenChange
}) {

  // ========================================
  // CENTRALIZED PORTFOLIO DATA
  // ========================================

  const {
    profile,
    updateProfile,
    loading,
    errors,
    fetchResource
  } = usePortfolio();

  // ========================================
  // LOCAL FORM STATES
  // ========================================

  const [formData, setFormData] = useState(emptyProfile);

  const [pictureFile, setPictureFile] = useState(null);

  const [picturePreview, setPicturePreview] = useState("");

  const [resumeFile, setResumeFile] = useState(null);

  const [resumePreview, setResumePreview] = useState("");

  const [removePicture, setRemovePicture] = useState(false);

  const [removeResume, setRemoveResume] = useState(false);

  const [error, setError] = useState("");

  const [saving, setSaving] = useState(false);

  // Determine whether form editing should be disabled
  const formDisabled =
    saving ||
    loading.profile ||
    Boolean(errors.profile);

  // ========================================
  // LOAD EXISTING PROFILE INFORMATION
  // ========================================

  useEffect(() => {

    if (open) {

      setFormData({
        ...emptyProfile,
        ...profile
      });

      setPictureFile(null);
      setResumeFile(null);

      setRemovePicture(false);
      setRemoveResume(false);

      setError("");
    }

  }, [open, profile]);

  // ========================================
  // CREATE PROFILE PICTURE PREVIEW
  // ========================================

  useEffect(() => {

    if (!open || !pictureFile) {

      setPicturePreview("");
      return;
    }

    const previewUrl =
      URL.createObjectURL(pictureFile);

    setPicturePreview(previewUrl);

    // Release temporary browser memory
    return () => URL.revokeObjectURL(previewUrl);

  }, [open, pictureFile]);

  // ========================================
  // CREATE RESUME PREVIEW
  // ========================================

  useEffect(() => {

    if (!open || !resumeFile) {

      setResumePreview("");
      return;
    }

    const previewUrl =
      URL.createObjectURL(resumeFile);

    setResumePreview(previewUrl);

    // Release temporary browser memory
    return () => URL.revokeObjectURL(previewUrl);

  }, [open, resumeFile]);

  // ========================================
  // HANDLE TEXT FIELD CHANGES
  // ========================================

  function handleChange(event) {

    const { name, value } = event.target;

    setFormData(previous => ({
      ...previous,
      [name]: value
    }));
  }

  // ========================================
  // HANDLE PROFILE PICTURE SELECTION
  // ========================================

  function handlePictureChange(event) {

    const file = event.target.files[0];

    event.target.value = "";

    if (!file) return;

    setError("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    // Validate picture format
    if (!allowedTypes.includes(file.type)) {

      setError(
        "Please select a JPG, PNG or WebP image."
      );

      return;
    }

    // Validate picture size
    if (file.size > 1024 * 1024) {

      setError(
        "The profile picture must not exceed 1 MB."
      );

      return;
    }

    // Store the actual file for backend upload
    setPictureFile(file);

    // Cancel any previous removal request
    setRemovePicture(false);
  }

  // ========================================
  // REMOVE PROFILE PICTURE
  // ========================================

  function handleRemovePicture() {

    setPictureFile(null);

    // Tell the backend to remove the saved picture
    setRemovePicture(true);

    setFormData(previous => ({
      ...previous,
      picture: ""
    }));
  }

  // ========================================
  // HANDLE RESUME SELECTION
  // ========================================

  function handleResumeChange(event) {

    const file = event.target.files[0];

    event.target.value = "";

    if (!file) return;

    setError("");

    // Validate resume format
    if (file.type !== "application/pdf") {

      setError(
        "Please upload your resume in PDF format."
      );

      return;
    }

    // Validate resume size
    if (file.size > 5 * 1024 * 1024) {

      setError(
        "The resume must not exceed 5 MB."
      );

      return;
    }

    // Store the actual PDF for backend upload
    setResumeFile(file);

    // Cancel any previous removal request
    setRemoveResume(false);

    setFormData(previous => ({
      ...previous,
      resumeFileName: file.name
    }));
  }

  // ========================================
  // REMOVE RESUME
  // ========================================

  function handleRemoveResume() {

    setResumeFile(null);

    // Tell the backend to remove the saved resume
    setRemoveResume(true);

    setFormData(previous => ({
      ...previous,
      resumeUrl: "",
      resumeFileName: ""
    }));
  }

  // ========================================
  // SAVE PROFILE TO BACKEND
  // ========================================

  async function handleSubmit(event) {

    event.preventDefault();

    if (formDisabled) return;

    setError("");

    setSaving(true);

    try {

      // Validate required information
      if (!formData.name.trim()) {

        throw new Error(
          "Your full name is required."
        );
      }

      // Save through centralized portfolio data
      await updateProfile(
        formData,
        pictureFile,
        resumeFile,
        removePicture,
        removeResume
      );

      // Close panel after successful backend save
      onOpenChange(false);

    } catch (err) {

      setError(
        err.message || "Unable to save your profile."
      );

    } finally {

      setSaving(false);
    }
  }

  // ========================================
  // DERIVED DISPLAY VALUES
  // ========================================

  // Display selected picture or existing Cloudinary picture
  const currentPictureUrl = removePicture
    ? ""
    : pictureFile
      ? picturePreview
      : formData.picture;

  // Display selected resume or existing Cloudinary resume
  const currentResumeUrl = removeResume
    ? ""
    : resumeFile
      ? resumePreview
      : formData.resumeUrl;

  // Generate initials when no profile picture exists
  const initials = (formData.name || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(word => word[0])
    .join("")
    .toUpperCase();

  // ========================================
  // PROFILE PANEL INTERFACE
  // ========================================

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(value) => {
        if (!saving) {
          onOpenChange(value);
        }
      }}
    >

      <Dialog.Portal>

        {/* Background overlay */}

        <Dialog.Overlay
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
        />

        {/* Profile panel */}

        <Dialog.Content
          className="
            admin-dialog profile-panel
            fixed top-0 right-0 bottom-0
            z-[60] w-full sm:max-w-xl
            bg-[#fffafb] shadow-2xl
            flex flex-col overflow-hidden
          "
        >

          {/* ==================================
              HEADER
          ================================== */}

          <div className="flex items-center justify-between gap-4 border-b border-pink-200 bg-white px-5 py-5 sm:px-6">

            <div>

              <Dialog.Title
                className="text-xl font-bold text-[#35232d]"
              >
                My Profile
              </Dialog.Title>

              <Dialog.Description
                className="mt-1 text-sm text-[#986476]"
              >
                Manage your personal and professional information.
              </Dialog.Description>

            </div>

            <Dialog.Close asChild>

              <button
                type="button"
                aria-label="Close profile"
                disabled={saving}
                className="shrink-0 rounded-lg p-2 text-[#986476] hover:bg-pink-100"
              >
                <X size={22} />
              </button>

            </Dialog.Close>

          </div>

          {/* ==================================
              PROFILE FORM
          ================================== */}

          <form
            onSubmit={handleSubmit}
            className="flex flex-1 min-h-0 flex-col"
          >

            {/* Scrollable content */}

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">

              {/* Loading message */}

              {loading.profile && (

                <div
                  role="status"
                  className="rounded-lg border border-pink-200 bg-white p-4 text-sm text-[#986476]"
                >
                  Loading your profile information...
                </div>

              )}

              {/* Backend retrieval error */}

              {errors.profile && (

                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600"
                >

                  <p>{errors.profile}</p>

                  <button
                    type="button"
                    onClick={() => {
                      fetchResource("profile").catch(() => {});
                    }}
                    disabled={saving || loading.profile}
                    className="mt-2 font-medium underline"
                  >
                    Try again
                  </button>

                </div>

              )}

              {/* Disable editing while loading or saving */}

              <fieldset
                disabled={formDisabled}
                className="min-w-0 space-y-5"
              >

                {/* ==================================
                    PERSONAL INFORMATION
                ================================== */}

                <ProfileSection
                  title="Personal Information"
                  icon={UserRound}
                >

                  {/* Profile picture */}

                  <div className="flex flex-col sm:flex-row items-center gap-5">

                    <div className="relative shrink-0">

                      {currentPictureUrl ? (

                        <img
                          src={currentPictureUrl}
                          alt="Profile"
                          className="h-24 w-24 rounded-full object-cover border-4 border-pink-100"
                        />

                      ) : (

                        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#fce3eb] text-2xl font-semibold text-[#b9446d]">

                          {initials || <UserRound size={36} />}

                        </div>

                      )}

                      {/* Change picture button */}

                      <label
                        htmlFor="profile-picture"
                        className="absolute bottom-0 right-0 cursor-pointer rounded-full bg-[#cf5b82] p-2 text-white shadow"
                        title="Change profile picture"
                      >

                        <Camera size={15} />

                        <input
                          id="profile-picture"
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handlePictureChange}
                          disabled={formDisabled}
                          className="hidden"
                        />

                      </label>

                    </div>

                    <div className="space-y-2 text-center sm:text-left">

                      <p className="font-medium text-[#35232d]">
                        Profile Picture
                      </p>

                      <p className="text-xs text-[#986476]">
                        JPG, PNG or WebP. Maximum 1 MB.
                      </p>

                      {/* Selected picture information */}

                      {pictureFile && (

                        <p className="break-all text-xs text-[#b9446d]">
                          {pictureFile.name} — Ready to upload
                        </p>

                      )}

                      {/* Remove picture */}

                      {(currentPictureUrl || pictureFile) && (

                        <button
                          type="button"
                          onClick={handleRemovePicture}
                          disabled={formDisabled}
                          className="text-xs text-red-500 hover:underline"
                        >
                          Remove picture
                        </button>

                      )}

                      {removePicture && (

                        <p className="text-xs text-red-500">
                          Picture will be removed when you save.
                        </p>

                      )}

                    </div>

                  </div>

                  {/* Full name */}

                  <ProfileField
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />

                  {/* Professional title */}

                  <ProfileField
                    label="Professional Title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. Software Engineering Student"
                  />

                  {/* Email */}

                  <ProfileField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your professional email"
                  />

                  {/* Location */}

                  <ProfileField
                    label="Location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Toronto, Canada"
                  />

                </ProfileSection>

                {/* ==================================
                    PORTFOLIO CONTENT
                ================================== */}

                <ProfileSection
                  title="Portfolio Content"
                  icon={FilePenLine}
                >

                  {/* Welcome statement */}

                  <ProfileField
                    label="Welcome Statement"
                    name="welcomeStatement"
                    value={formData.welcomeStatement}
                    onChange={handleChange}
                    placeholder="Write a welcoming introduction..."
                    description="This statement will appear on your homepage."
                    multiline
                  />

                  {/* About me */}

                  <ProfileField
                    label="About Me"
                    name="about"
                    value={formData.about}
                    onChange={handleChange}
                    placeholder="Describe your background, experience and interests..."
                    description="Introduce yourself to your portfolio visitors."
                    multiline
                  />

                  {/* Mission statement */}

                  <ProfileField
                    label="Mission Statement"
                    name="mission"
                    value={formData.mission}
                    onChange={handleChange}
                    placeholder="Describe your professional goals and values..."
                    description="Explain your professional purpose and aspirations."
                    multiline
                  />

                </ProfileSection>

                {/* ==================================
                    PROFESSIONAL LINKS
                ================================== */}

                <ProfileSection
                  title="Professional Links"
                  icon={Link}
                >

                  {/* LinkedIn */}

                  <ProfileField
                    label="LinkedIn URL"
                    name="linkedinUrl"
                    type="url"
                    value={formData.linkedinUrl}
                    onChange={handleChange}
                    placeholder="https://www.linkedin.com/in/..."
                  />

                  {/* GitHub */}

                  <ProfileField
                    label="GitHub URL"
                    name="githubUrl"
                    type="url"
                    value={formData.githubUrl}
                    onChange={handleChange}
                    placeholder="https://github.com/..."
                  />

                </ProfileSection>

                {/* ==================================
                    RESUME MANAGEMENT
                ================================== */}

                <ProfileSection
                  title="Resume Management"
                  icon={FileText}
                >

                  {/* Existing or selected resume */}

                  {formData.resumeFileName && (

                    <div className="rounded-xl border border-pink-200 bg-[#fff0f5] p-4">

                      <div className="flex items-center gap-3">

                        <div className="shrink-0 rounded-lg bg-white p-3">

                          <FileText
                            size={24}
                            className="text-[#cf5b82]"
                          />

                        </div>

                        <div className="min-w-0 flex-1">

                          <p className="break-all text-sm font-medium text-[#35232d]">
                            {formData.resumeFileName}
                          </p>

                          <p className="mt-1 text-xs text-[#986476]">

                            {resumeFile
                              ? `${(resumeFile.size / 1024).toFixed(1)} KB · Ready to upload`
                              : currentResumeUrl
                                ? "Current resume · Saved in cloud storage"
                                : "File not yet uploaded"}

                          </p>

                        </div>

                      </div>

                      {/* Resume actions */}

                      <div className="mt-4 flex flex-wrap items-center gap-3">

                        {currentResumeUrl && (

                          <>

                            {/* View resume */}

                            <a
                              href={currentResumeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-outline inline-flex items-center gap-2 text-xs"
                            >

                              <ExternalLink size={14} />

                              View

                            </a>

                            {/* Download resume */}

                            <a
                              href={currentResumeUrl}
                              download={formData.resumeFileName}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-outline inline-flex items-center gap-2 text-xs"
                            >

                              <Download size={14} />

                              Download

                            </a>

                          </>

                        )}

                        {/* Remove resume */}

                        <button
                          type="button"
                          onClick={handleRemoveResume}
                          disabled={formDisabled}
                          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-red-500 hover:bg-red-50"
                        >

                          <Trash2 size={14} />

                          Remove

                        </button>

                      </div>

                    </div>

                  )}

                  {/* Resume removal message */}

                  {removeResume && (

                    <div className="rounded-lg border border-red-100 bg-red-50 p-3 text-xs text-red-500">
                      Your resume will be removed when you save.
                    </div>

                  )}

                  {/* Resume upload */}

                  <label
                    htmlFor="profile-resume"
                    className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed border-pink-200 bg-[#fffafb] p-6 text-center transition-colors hover:border-[#cf5b82] hover:bg-[#fff0f5]"
                  >

                    <div className="rounded-full bg-[#fce3eb] p-3">

                      <Upload
                        size={24}
                        className="text-[#cf5b82]"
                      />

                    </div>

                    <p className="text-sm font-semibold text-[#b9446d]">

                      {formData.resumeFileName
                        ? "Click to replace your resume"
                        : "Click to upload your resume"}

                    </p>

                    <p className="text-xs text-[#986476]">
                      PDF format only. Maximum 5 MB.
                    </p>

                    <input
                      id="profile-resume"
                      type="file"
                      accept="application/pdf"
                      onChange={handleResumeChange}
                      disabled={formDisabled}
                      className="hidden"
                    />

                  </label>

                  <p className="text-xs leading-relaxed text-[#986476]">
                    Your resume is uploaded to cloud storage when
                    you save your profile. It can be displayed on
                    your public portfolio once the public resume
                    link is connected.
                  </p>

                </ProfileSection>

              </fieldset>

              {/* ==================================
                  FORM ERROR MESSAGE
              ================================== */}

              {error && (

                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600"
                >

                  {error}

                </div>

              )}

            </div>

            {/* ==================================
                FIXED FOOTER
            ================================== */}

            <div className="border-t border-pink-200 bg-white px-4 py-4 sm:px-6">

              <p className="mb-3 text-xs text-[#986476]">
                Profile changes are saved to the database.
                Pictures and resumes are uploaded to cloud storage
                when you click Save Changes.
              </p>

              <div className="flex justify-end gap-3">

                {/* Cancel button */}

                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  disabled={saving}
                  className="btn-outline"
                >
                  Cancel
                </button>

                {/* Save button */}

                <button
                  type="submit"
                  disabled={formDisabled}
                  className="btn-pink inline-flex items-center justify-center gap-2"
                >

                  {saving ? (

                    <>

                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />

                      Saving...

                    </>

                  ) : (

                    <>

                      <Save size={17} />

                      Save Changes

                    </>

                  )}

                </button>

              </div>

            </div>

          </form>

        </Dialog.Content>

      </Dialog.Portal>

    </Dialog.Root>
  );
}