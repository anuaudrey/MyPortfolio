/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is a contact form component that allows users to send messages. It includes fields for name, email, subject, and message, along with validation and error handling. The form also provides feedback on the success or failure of the message submission.
 */
import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, LoaderCircle } from "lucide-react";
import { adminApi } from "../services/adminApi";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: ""
};

const inputClass = "mt-2 w-full rounded-xl border border-[#ded7d0] bg-[#f7f4f0] px-4 py-3 text-[#292624] outline-none transition-colors focus:border-[#b68f86] disabled:opacity-60";

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData(previous => ({ ...previous, [name]: value }));
    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (sending) {
      return;
    }

    setError("");
    setSuccess("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setError("Please complete all the required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSending(true);

    try {
      await adminApi.sendMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        website: formData.website
      });

      setSuccess("Thank you for reaching out! Your message has been sent successfully.");
      setFormData(initialForm);

    } catch (error) {
      setError(error.message || "Unable to send your message. Please try again.");

    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-[#ded7d0] bg-[#efeae4] p-6 sm:p-8">
      <h2 className="font-display text-3xl text-[#292624]">Send me a message</h2>
      <p className="mt-2 text-sm leading-6 text-[#77716b]">Have a question, an opportunity or an idea? I would love to hear from you.</p>

      <div className="mt-8 space-y-6">
        <div>
          <label htmlFor="contact-name" className="text-sm font-medium text-[#292624]">Full Name</label>
          <input id="contact-name" name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Your full name" autoComplete="name" maxLength={100} required disabled={sending} className={inputClass} />
        </div>

        <div>
          <label htmlFor="contact-email" className="text-sm font-medium text-[#292624]">Email Address</label>
          <input id="contact-email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Your email address" autoComplete="email" maxLength={254} required disabled={sending} className={inputClass} />
        </div>

        <div>
          <label htmlFor="contact-subject" className="text-sm font-medium text-[#292624]">Subject</label>
          <input id="contact-subject" name="subject" type="text" value={formData.subject} onChange={handleChange} placeholder="What would you like to discuss?" maxLength={200} required disabled={sending} className={inputClass} />
        </div>

        <div>
          <label htmlFor="contact-message" className="text-sm font-medium text-[#292624]">Message</label>
          <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} placeholder="Write your message here..." rows={6} maxLength={5000} required disabled={sending} className={`${inputClass} resize-y`} />
          <p className="mt-1 text-right text-xs text-[#77716b]">{formData.message.length}/5000</p>
        </div>

        <div className="hidden" aria-hidden="true">
          <input name="website" type="text" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
        </div>

        {success && (
          <div role="status" className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
            <CheckCircle2 size={20} className="shrink-0" />
            <p>{success}</p>
          </div>
        )}

        {error && (
          <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={20} className="shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <p className="text-xs leading-5 text-[#77716b]">Your information will be stored and used to respond to your inquiry. Please do not include sensitive personal information.</p>

        <button type="submit" disabled={sending} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#b68f86] px-6 py-3 font-medium text-white transition-colors hover:bg-[#a67b72] disabled:cursor-not-allowed disabled:opacity-60">
          {sending ? <LoaderCircle size={18} className="animate-spin" /> : <Send size={18} />}
          {sending ? "Sending message..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}