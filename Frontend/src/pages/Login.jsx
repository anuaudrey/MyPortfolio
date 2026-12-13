import { useState } from "react";
import { Link, Navigate, useNavigate, useLocation } from "react-router-dom";
import { Mail, LockKeyhole, ArrowRight, LoaderCircle } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  email: "",
  password: ""
};

export default function Login() {
  const { login, isAuthenticated, loading, sessionError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const requestedPath = location.state?.from;
  const redirectPath = typeof requestedPath === "string" && (requestedPath === "/admin" || requestedPath.startsWith("/admin/")) ? requestedPath : "/admin";

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: "" }));
    setFeedback("");
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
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
      await login(formData.email.trim().toLowerCase(), formData.password);
      navigate(redirectPath, { replace: true });
    } catch (error) {
      setFeedback(error.message || "Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (isAuthenticated && !loading) {
    return <Navigate to={redirectPath} replace />;
  }

  return (
    <AuthLayout title="Welcome back." subtitle="Sign in to your account to continue.">
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {location.state?.registered && (
          <p role="status" className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            Your account has been created successfully. You can now sign in.
          </p>
        )}

        <AuthInput label="Email address" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" icon={Mail} error={errors.email} autoComplete="email" maxLength={254} disabled={submitting || loading} />

        <AuthInput label="Password" name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Enter your password" icon={LockKeyhole} error={errors.password} autoComplete="current-password" disabled={submitting || loading} />

        {(feedback || sessionError) && (
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {feedback || sessionError}
          </p>
        )}

        <button type="submit" disabled={submitting || loading} className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#b68f86] px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#a67b72] disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? "Signing In..." : loading ? "Verifying Session..." : "Sign In"}

          {submitting || loading ? (
            <LoaderCircle size={18} className="animate-spin" />
          ) : (
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          )}
        </button>
      </form>

      <div className="mt-8 border-t border-[#ded7d0] pt-6 text-center">
        <p className="text-sm text-[#77716b]">
          Don't have an account?{" "}
          <Link to="/signup" className="font-semibold text-[#b68f86] underline-offset-4 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}