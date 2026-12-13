import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { UserRound, Mail, LockKeyhole, ArrowRight, LoaderCircle } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  firstname: "",
  lastname: "",
  email: "",
  password: "",
  confirmPassword: ""
};

export default function SignUp() {
  const { signup, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: "", ...(name === "password" ? { confirmPassword: "" } : {}) }));
    setFeedback("");
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.firstname.trim()) {
      newErrors.firstname = "First name is required.";
    }

    if (!formData.lastname.trim()) {
      newErrors.lastname = "Last name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters.";
    } else if (new TextEncoder().encode(formData.password).length > 72) {
      newErrors.password = "Password exceeds the maximum allowed length.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting || loading || !validateForm()) {
      return;
    }

    setSubmitting(true);
    setFeedback("");

    try {
      await signup({
        firstname: formData.firstname.trim(),
        lastname: formData.lastname.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password
      });

      navigate("/login", {
        replace: true,
        state: { registered: true }
      });
    } catch (error) {
      if (error.status === 409) {
        setErrors(previous => ({ ...previous, email: error.message }));
      } else {
        setFeedback(error.message || "Unable to create your account. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (isAuthenticated && !loading) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <AuthLayout title="Let's get started." subtitle="Create your account and become part of this space.">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <AuthInput label="First name" name="firstname" value={formData.firstname} onChange={handleChange} placeholder="First name" icon={UserRound} error={errors.firstname} autoComplete="given-name" maxLength={100} disabled={submitting || loading} />

          <AuthInput label="Last name" name="lastname" value={formData.lastname} onChange={handleChange} placeholder="Last name" icon={UserRound} error={errors.lastname} autoComplete="family-name" maxLength={100} disabled={submitting || loading} />
        </div>

        <AuthInput label="Email address" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" icon={Mail} error={errors.email} autoComplete="email" maxLength={254} disabled={submitting || loading} />

        <div>
          <AuthInput label="Password" name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Create a password" icon={LockKeyhole} error={errors.password} autoComplete="new-password" disabled={submitting || loading} />

          <p className="mt-2 text-xs leading-5 text-[#77716b]">
            Use at least 8 characters. A longer, unique password is recommended.
          </p>
        </div>

        <AuthInput label="Confirm password" name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm your password" icon={LockKeyhole} error={errors.confirmPassword} autoComplete="new-password" disabled={submitting || loading} />

        {feedback && (
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {feedback}
          </p>
        )}

        <button type="submit" disabled={submitting || loading} className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#b68f86] px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#a67b72] disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? "Creating Account..." : "Create Account"}

          {submitting ? (
            <LoaderCircle size={18} className="animate-spin" />
          ) : (
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          )}
        </button>
      </form>

      <div className="mt-8 border-t border-[#ded7d0] pt-6 text-center">
        <p className="text-sm text-[#77716b]">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-[#b68f86] underline-offset-4 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}