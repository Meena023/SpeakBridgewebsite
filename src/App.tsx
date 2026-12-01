
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";

import Login from "./auth/Login";
import Signup from "./auth/Signup";
import TongueTwisters from "./tonguepagess/TongueTwisters";
import ShadowingLibrary from "./shadowing/ShadowingLibrary";
import ShadowingPractice from "./shadowing/ShadowingPractice";

import {
  AudioLines,
  Headphones,
  Lightbulb,
  Mic,
  Sparkles,
  Users,
  MessageCircle,
  ArrowRight,
  Volume2,
  Target,
  Trophy,
} from "lucide-react";

const features = [
  {
    icon: AudioLines,
    title: "Tongue Twisters",
    description:
      "Improve your pronunciation, articulation and clarity through fun speaking challenges.",
    color: "#F9B4AB",
    label: "Speak Clearly",
  },
  {
    icon: Headphones,
    title: "Shadowing Practice",
    description:
      "Listen, repeat and improve your speaking rhythm, tone, pace and expression.",
    color: "#BBD4CE",
    label: "Improve Delivery",
  },
  {
    icon: Lightbulb,
    title: "Random Speaking Topics",
    description:
      "Explore interesting topics and practise expressing your thoughts spontaneously.",
    color: "#FDEBD3",
    label: "Think & Speak",
  },
  {
    icon: Mic,
    title: "Speaking Recorder",
    description:
      "Record yourself for 1, 3 or 5 minutes and observe your speaking progress.",
    color: "#BBD4CE",
    label: "Track Progress",
  },
  {
    icon: Sparkles,
    title: "AI Communication Feedback",
    description:
      "Understand your speaking pace, clarity, filler words and delivery with helpful feedback.",
    color: "#F9B4AB",
    label: "Get Feedback",
  },
  {
    icon: Users,
    title: "Connect with People",
    description:
      "Practise real conversations, exchange ideas and build social confidence.",
    color: "#FDEBD3",
    label: "Connect & Grow",
  },
];

function Home() {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-[#FFFDFC] text-[#264E70]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#BBD4CE]/60 bg-[#FFFDFC]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#264E70] text-white">
              <MessageCircle size={23} />
            </div>

            <span className="text-2xl font-extrabold">
              Speak<span className="text-[#679186]">Bridge</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <button onClick={() => scrollToSection("home")}>Home</button>
            <button onClick={() => scrollToSection("features")}>Practice</button>
            <button onClick={() => scrollToSection("about")}>About</button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={handleLogout}
              className="rounded-full bg-[#264E70] px-6 py-3 font-semibold text-white transition hover:bg-[#679186]"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main>
        <section id="home" className="overflow-hidden px-6 py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#FDEBD3] px-4 py-2 text-sm font-semibold">
                <Sparkles size={17} className="text-[#679186}" />
                Your journey to confident communication
              </div>

              <h1 className="text-5xl font-extrabold leading-tight md:text-6xl">
                Find Your Voice.
                <span className="block text-[#679186]">
                  Build Confidence.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-[#526878]">
                Great communication begins with confidence. Practise speaking,
                express your thoughts clearly and discover the power of your voice
                with SpeakBridge.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <button
                  onClick={() => scrollToSection("features")}
                  className="rounded-full bg-[#264E70] px-8 py-4 font-bold text-white transition hover:bg-[#679186]"
                >
                  Start Practising <ArrowRight className="ml-2 inline" size={19} />
                </button>

                <button
                  onClick={() => scrollToSection("about")}
                  className="rounded-full border-2 border-[#264E70] px-8 py-4 font-bold hover:bg-[#FDEBD3]"
                >
                  Explore SpeakBridge
                </button>
              </div>

              <div className="mt-10 flex flex-wrap gap-6 text-sm font-medium text-[#526878]">
                <span className="flex items-center gap-2">
                  <Target size={18} className="text-[#679186}" />
                  Build confidence
                </span>

                <span className="flex items-center gap-2">
                  <Volume2 size={18} className="text-[#679186}" />
                  Speak clearly
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="rounded-[3rem] bg-[#FDEBD3] p-10 md:p-14">
                <div className="mx-auto flex h-64 w-64 items-center justify-center rounded-full bg-[#BBD4CE] md:h-80 md:w-80">
                  <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[#264E70] text-white shadow-xl md:h-52 md:w-52">
                    <Mic size={90} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="absolute -left-3 top-12 rounded-2xl bg-white p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#F9B4AB] p-3">
                      <Volume2 size={22} />
                    </div>

                    <div>
                      <p className="font-bold">Speak Clearly</p>
                      <p className="text-xs text-gray-500">Find your voice</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-3 bottom-12 rounded-2xl bg-white p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#BBD4CE] p-3">
                      <Trophy size={22} />
                    </div>

                    <div>
                      <p className="font-bold">Grow Every Day</p>
                      <p className="text-xs text-gray-500">Build confidence</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="bg-[#FDEBD3]/50 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="font-bold uppercase tracking-widest text-[#679186]">
                Explore & Practise
              </span>

              <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
                Build Your Communication Skills
              </h2>

              <p className="mt-5 text-lg leading-8 text-[#526878]">
                Discover interactive activities designed to help you become
                a more confident and effective communicator.
              </p>
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="rounded-3xl border border-[#BBD4CE]/70 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                  >
                    <div
                      className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl"
                      style={{ backgroundColor: feature.color }}
                    >
                      <Icon size={30} className="text-[#264E70]" />
                    </div>

                    <span className="text-xs font-bold uppercase tracking-wider text-[#679186]">
                      {feature.label}
                    </span>

                    <h3 className="mt-3 text-xl font-bold">
                      {feature.title}
                    </h3>

                    <p className="mt-4 leading-7 text-[#64748b]">
                      {feature.description}
                    </p>

                    <button
                      onClick={() => {
                        if (feature.title === "Tongue Twisters") {
                          window.location.href = "/tongue-twisters";
                        } else if (feature.title === "Shadowing Practice") {
                          window.location.href = "/shadowing";
                        } else {
                          alert("This activity will be available soon!");
                        }
                      }}
                      className="mt-7 inline-flex items-center gap-2 font-bold text-[#264E70] hover:text-[#679186]"
                    >
                      Explore Activity <ArrowRight size={17} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="px-6 py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
            <div>
              <span className="font-bold uppercase tracking-widest text-[#679186]">
                About SpeakBridge
              </span>

              <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
                Your Voice Has the Power to Connect.
              </h2>

              <p className="mt-6 text-lg leading-8 text-[#526878]">
                SpeakBridge is a communication-confidence platform designed
                to help people overcome hesitation, share ideas, participate
                in conversations and express themselves with confidence.
              </p>

              <p className="mt-4 leading-8 text-[#526878]">
                Through interactive speaking activities and practical
                communication exercises, you can develop skills that help
                you in everyday conversations, presentations and interviews.
              </p>

              <button
                onClick={() => scrollToSection("features")}
                className="mt-8 rounded-full bg-[#264E70] px-8 py-4 font-bold text-white hover:bg-[#679186]"
              >
                Discover Activities <ArrowRight className="ml-2 inline" size={18} />
              </button>
            </div>

            <div className="rounded-[2.5rem] bg-[#BBD4CE]/50 p-10 md:p-14">
              <div className="grid grid-cols-2 gap-5">
                <div className="rounded-3xl bg-white p-7">
                  <Mic size={32} className="text-[#679186]" />
                  <h3 className="mt-5 font-bold">Speak</h3>
                  <p className="mt-2 text-sm text-gray-500">Find your voice.</p>
                </div>

                <div className="mt-10 rounded-3xl bg-[#FDEBD3] p-7">
                  <MessageCircle size={32} className="text-[#264E70]" />
                  <h3 className="mt-5 font-bold">Connect</h3>
                  <p className="mt-2 text-sm text-gray-500">Share your thoughts.</p>
                </div>

                <div className="rounded-3xl bg-[#F9B4AB] p-7">
                  <Sparkles size={32} className="text-[#264E70]" />
                  <h3 className="mt-5 font-bold">Improve</h3>
                  <p className="mt-2 text-sm text-gray-600">Grow every day.</p>
                </div>

                <div className="mt-10 rounded-3xl bg-white p-7">
                  <Users size={32} className="text-[#679186]" />
                  <h3 className="mt-5 font-bold">Engage</h3>
                  <p className="mt-2 text-sm text-gray-500">Build connections.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-20">
          <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#264E70] px-8 py-16 text-center text-white md:px-16">
            <h2 className="text-3xl font-extrabold md:text-5xl">
              Ready to Find Your Voice?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#E1ECE9]">
              Every confident speaker starts somewhere. Take your first step
              towards better communication with SpeakBridge.
            </p>

            <button
              onClick={() => scrollToSection("features")}
              className="mt-8 rounded-full bg-[#F9B4AB] px-8 py-4 font-bold text-[#264E70] hover:bg-[#FDEBD3]"
            >
              Start Practising <ArrowRight className="ml-2 inline" size={18} />
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#264E70] px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">
          <div>
            <h2 className="text-2xl font-extrabold">SpeakBridge</h2>
            <p className="mt-2 text-sm text-[#D6E5E1]">
              Find your voice. Build confidence.
            </p>
          </div>

          <p className="text-sm text-[#D6E5E1]">
            © {new Date().getFullYear()} SpeakBridge. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

// Reusable login protection for private pages.
function ProtectedPage({ children }: { children: React.ReactNode }) {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      setAuthenticated(!error && !!data.session);
      setChecking(false);
    };

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setAuthenticated(!!session);
      setChecking(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFDFC] text-[#264E70]">
        Checking your login...
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

// Redirect already logged-in users away from the login page.
function PublicLogin() {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      setAuthenticated(!error && !!data.session);
      setChecking(false);
    };

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setAuthenticated(!!session);
      setChecking(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFDFC] text-[#264E70]">
        Checking your login...
      </div>
    );
  }

  if (authenticated) {
    return <Navigate to="/" replace />;
  }

  return <Login />;
}

// Redirect already logged-in users away from the signup page.
function PublicSignup() {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      setAuthenticated(!error && !!data.session);
      setChecking(false);
    };

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setAuthenticated(!!session);
      setChecking(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFDFC] text-[#264E70]">
        Checking your account...
      </div>
    );
  }

  if (authenticated) {
    return <Navigate to="/" replace />;
  }

  return <Signup />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<PublicLogin />} />
        <Route path="/signup" element={<PublicSignup />} />

        <Route
          path="/"
          element={
            <ProtectedPage>
              <Home />
            </ProtectedPage>
          }
        />

        <Route
          path="/tongue-twisters"
          element={
            <ProtectedPage>
              <TongueTwisters />
            </ProtectedPage>
          }
        />

        <Route
          path="/shadowing"
          element={
            <ProtectedPage>
              <ShadowingLibrary />
            </ProtectedPage>
          }
        />

        <Route
          path="/shadowing/practice/:clipId"
          element={
            <ProtectedPage>
              <ShadowingPractice />
            </ProtectedPage>
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
