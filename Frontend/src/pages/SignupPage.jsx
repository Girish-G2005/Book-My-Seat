
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SeatLogo } from "../components/SeatLogo";
import { signupUser } from "../lib/authService";

export default function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await signupUser({
        username,
        email,
        password,
      });

      navigate("/login");
    } catch (err) {
      const data = err.response?.data;

      setError(
        Array.isArray(data?.error)
          ? data.error.join(" ")
          : data?.error || "Signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">

      {/* Header */}
      <header className="px-4 sm:px-6 lg:px-8 h-16 flex items-center max-w-7xl mx-auto w-full">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#64748B] hover:text-[#101828] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>
      </header>

      {/* Signup Form */}
      <main className="flex-1 flex items-center justify-center px-4 pb-16">
        <div className="w-full max-w-md">

          <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-24px_rgba(16,24,40,0.2)] p-8">

            {/* Brand */}
            <div className="flex items-center gap-2.5">
              <SeatLogo size={36} />
              <span className="font-sans font-extrabold text-lg text-[#101828] tracking-tight">
                BookMySeat
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-sans mt-6 text-2xl font-bold text-[#101828]">
              Create your account
            </h1>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">

              {/* Username */}
              <div>
                <label
                  htmlFor="signup-username"
                  className="block text-sm font-medium text-[#101828] mb-1.5"
                >
                  Username
                </label>

                <input
                  id="signup-username"
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Choose a username"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-sm font-medium text-[#101828] mb-1.5"
                >
                  Email
                </label>

                <input
                  id="signup-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="signup-password"
                  className="block text-sm font-medium text-[#101828] mb-1.5"
                >
                  Password
                </label>

                <input
                  id="signup-password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
                />
              </div>

              {/* Error */}
              {error && (
                <p className="text-sm text-red-600">{error}</p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center justify-center text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-colors px-4 py-3 rounded-lg"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

            </form>

            {/* Login Link */}
            <p className="mt-5 text-center text-sm text-[#64748B]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                Sign In
              </Link>
            </p>

          </div>
        </div>
      </main>
    </div>
  );
}
