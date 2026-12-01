
import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  MessageCircle,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";
import { supabase } from "../lib/supabaseClient";

function isPasswordRecoveryUrl() {
  const url = new URL(window.location.href);

  const queryParams = url.searchParams;
  const hashParams = new URLSearchParams(url.hash.replace(/^#/, ""));

  return (
    queryParams.get("type") === "recovery" ||
    hashParams.get("type") === "recovery" ||
    queryParams.has("code") ||
    hashParams.has("access_token")
  );
}

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [recoveryLoading, setRecoveryLoading] = useState(false);

  const [recoveryMode, setRecoveryMode] = useState(
    () => isPasswordRecoveryUrl()
  );

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setRecoveryMode(true);
        setError("");
        setSuccess("Enter a new password for your account.");
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleForgotPassword = async () => {
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your email address first.");
      return;
    }

    setRecoveryLoading(true);

    try {
      const redirectTo = `${window.location.origin}/login`;

      const { error: resetError } =
        await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo,
        });

      if (resetError) {
        setError(resetError.message);
      } else {
        setSuccess(
          "Password reset email sent. Check your inbox and open the newest reset email."
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send the reset email. Please try again."
      );
    } finally {
      setRecoveryLoading(false);
    }
  };

  const handleUpdatePassword = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password.length < 6) {
      setError("Your new password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session) {
        setError(
          "Your password reset link could not be verified. Please request a new password reset email and open its newest link."
        );
        return;
      }

      const { error: updateError } =
        await supabase.auth.updateUser({ password });

      if (updateError) {
        setError(updateError.message);
      } else {
        setSuccess(
          "Your password has been updated successfully. You can now log in."
        );

        setRecoveryMode(false);
        setPassword("");
        window.history.replaceState({}, document.title, "/login");

        await supabase.auth.signOut();
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update the password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim() || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    setLoading(true);

    try {
      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        setError(loginError.message);
        return;
      }

      setSuccess("Login successful! Welcome to SpeakBridge.");

      setTimeout(() => {
        navigate("/", { replace: true });
      }, 900);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFFDFC] px-5 py-10">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link
          to="/"
          className="mb-8 flex items-center justify-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#264E70] text-white">
            <MessageCircle size={26} />
          </div>

          <span className="text-3xl font-extrabold text-[#264E70]">
            Speak<span className="text-[#679186]">Bridge</span>
          </span>
        </Link>

        {/* Login Card */}
        <div className="rounded-3xl border border-[#BBD4CE]/70 bg-white p-7 shadow-xl sm:p-10">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-extrabold text-[#264E70]">
              Welcome back
            </h1>

            <h2 className="mt-2 text-lg font-semibold text-[#679186]">
              {recoveryMode
                ? "Set a new password"
                : "Login to your account"}
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              {recoveryMode
                ? "Choose a new password for your SpeakBridge account."
                : "Continue your journey towards confident communication."}
            </p>
          </div>

          <form
            onSubmit={
              recoveryMode ? handleUpdatePassword : handleLogin
            }
            className="space-y-5"
          >
            {/* Email */}
            {!recoveryMode && (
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
            )}

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-[#264E70]"
                >
                  {recoveryMode ? "New password" : "Password"}
                </label>

                {!recoveryMode && (
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    disabled={recoveryLoading}
                    className="text-sm font-semibold text-[#679186] hover:underline disabled:opacity-60"
                  >
                    {recoveryLoading ? "Sending..." : "Forgot password?"}
                  </button>
                )}
              </div>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    recoveryMode
                      ? "Enter your new password"
                      : "Enter your password"
                  }
                  autoComplete={
                    recoveryMode ? "new-password" : "current-password"
                  }
                  required
                  className="w-full rounded-xl border border-[#BBD4CE] bg-[#FFFDFC] px-4 py-3.5 pr-12 text-[#264E70] outline-none transition focus:border-[#679186] focus:ring-2 focus:ring-[#BBD4CE]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#679186]"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
              >
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div
                role="status"
                className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700"
              >
                {success}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || success.startsWith("Login successful")}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#264E70] px-6 py-4 font-bold text-white shadow-md transition hover:bg-[#679186] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <LoaderCircle className="animate-spin" size={20} />
                  {recoveryMode
                    ? "Updating password..."
                    : "Logging in..."}
                </>
              ) : recoveryMode ? (
                "Update password"
              ) : success.startsWith("Login successful") ? (
                "Login successful!"
              ) : (
                <>
                  Login to SpeakBridge
                  <ArrowRight size={19} />
                </>
              )}
            </button>
          </form>

          {/* Signup */}
          {!recoveryMode && (
            <div className="mt-7 text-center text-sm text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-bold text-[#679186] hover:underline"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="mt-7 text-center text-xs leading-6 text-gray-400">
          By continuing, you agree to use SpeakBridge responsibly.
        </p>

        <Link
          to="/"
          className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-[#679186] hover:underline"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Login;
