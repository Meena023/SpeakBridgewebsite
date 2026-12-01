
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  MessageCircle,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";
import { supabase } from "../lib/supabaseClient";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill in all the fields.");
      return;
    }

    if (password.length < 6) {
      setError("Your password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { data, error: signupError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: name.trim(),
          },
          emailRedirectTo: window.location.origin,
        },
      });

      if (signupError) {
        if (signupError.message.toLowerCase().includes("already registered")) {
          setError("An account with this email may already exist. Please log in instead.");
        } else {
          setError(signupError.message);
        }

        setLoading(false);
        return;
      }

      if (data.session) {
        setSuccess("Your account has been created successfully! Welcome to SpeakBridge.");

        setTimeout(() => {
          navigate("/", { replace: true });
        }, 1200);
      } else {
        setSuccess(
          "Your account has been created! Please check your email and confirm your account before logging in."
        );
        setLoading(false);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFFDFC] px-5 py-10">
      <div className="w-full max-w-md">

        {/* Logo */}
        <Link to="/login" className="mb-8 flex items-center justify-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#264E70] text-white">
            <MessageCircle size={26} />
          </div>

          <span className="text-3xl font-extrabold text-[#264E70]">
            Speak<span className="text-[#679186]">Bridge</span>
          </span>
        </Link>

        {/* Signup Card */}
        <div className="rounded-3xl border border-[#BBD4CE]/70 bg-white p-7 shadow-xl sm:p-10">

          <div className="mb-8 text-center">
            <h1 className="text-3xl font-extrabold text-[#264E70]">
              Create your account
            </h1>

            <h2 className="mt-2 text-lg font-semibold text-[#679186]">
              Join SpeakBridge
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Start building confidence and becoming a better communicator.
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">

            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-[#264E70]"
              >
                Full name
              </label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                autoComplete="name"
                required
                className="w-full rounded-xl border border-[#BBD4CE] bg-[#FFFDFC] px-4 py-3.5 text-[#264E70] outline-none transition focus:border-[#679186] focus:ring-2 focus:ring-[#BBD4CE]"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-[#264E70]"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                autoComplete="email"
                required
                className="w-full rounded-xl border border-[#BBD4CE] bg-[#FFFDFC] px-4 py-3.5 text-[#264E70] outline-none transition focus:border-[#679186] focus:ring-2 focus:ring-[#BBD4CE]"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-[#264E70]"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password (at least 6 characters)"
                  autoComplete="new-password"
                  required
                  className="w-full rounded-xl border border-[#BBD4CE] bg-[#FFFDFC] px-4 py-3.5 pr-12 text-[#264E70] outline-none transition focus:border-[#679186] focus:ring-2 focus:ring-[#BBD4CE]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#679186]"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-[#264E70]"
              >
                Confirm password
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Enter your password again"
                  autoComplete="new-password"
                  required
                  className="w-full rounded-xl border border-[#BBD4CE] bg-[#FFFDFC] px-4 py-3.5 pr-12 text-[#264E70] outline-none transition focus:border-[#679186] focus:ring-2 focus:ring-[#BBD4CE]"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#679186]"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
              >
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div
                role="status"
                className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700"
              >
                {success}
              </div>
            )}

            {/* Signup Button */}
            <button
              type="submit"
              disabled={loading || !!success}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#264E70] px-6 py-4 font-bold text-white shadow-md transition hover:bg-[#679186] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <LoaderCircle className="animate-spin" size={20} />
                  Creating account...
                </>
              ) : success ? (
                "Account created!"
              ) : (
                <>
                  Create my account
                  <ArrowRight size={19} />
                </>
              )}
            </button>

          </form>

          {/* Login Link */}
          <div className="mt-7 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-[#679186] hover:underline"
            >
              Login
            </Link>
          </div>

        </div>

        <p className="mt-7 text-center text-xs leading-6 text-gray-400">
          Start your journey towards confident communication with SpeakBridge.
        </p>

      </div>
    </div>
  );
}

export default Signup;
