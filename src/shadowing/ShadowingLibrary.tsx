
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Play,
  Search,
  Mic,
  Sparkles,
  Film,
  Tv,
  Video,
  Quote,
  Heart,
} from "lucide-react";

type ClipCategory =
  | "Movies"
  | "Series"
  | "YouTube"
  | "Motivation"
  | "Famous Quotes"
  | "TED Talks";

type Clip = {
  id: string;
  title: string;
  speaker: string;
  accent: string;
  category: ClipCategory;
  difficulty: "Easy" | "Medium" | "Hard";
  duration: string;
  description: string;
  thumbnail: string;
};

const clips: Clip[] = [
  {
    id: "muniba-mazari-accept-the-way-you-are",
    title: "Muniba Mazari – Accept The Way You Are",
    speaker: "Muniba Mazari",
    accent: "Indian English",
    category: "Motivation",
    difficulty: "Medium",
    duration: "24 sec",
    description:
      "Practise Muniba Mazari's message about accepting yourself, letting go of loss, and finding strength within.",
    thumbnail: "/videos/muniba-mazari-accept-the-way-you-are-thumbnail.jpg",
  },
  {
    id: "nick-vujicic-you-may-have-arms-and-legs",
    title: "Nick Vujicic – You May Have Arms and Legs",
    speaker: "Nick Vujicic",
    accent: "American",
    category: "Motivation",
    difficulty: "Medium",
    duration: "29 sec",
    description:
      "Practise Nick Vujicic's motivational message about knowing your value, purpose, and destiny.",
    thumbnail: "/videos/nick-vujicic-you-may-have-arms-and-legs-thumbnail.jpg",
  },
  {
    id: "michelle-obama-power-of-hope",
    title: "Michelle Obama – The Power of Hope",
    speaker: "Michelle Obama",
    accent: "American",
    category: "Motivation",
    difficulty: "Medium",
    duration: "23 sec",
    description:
      "Practise Michelle Obama's message about hope, hard work, and believing in what is possible.",
    thumbnail: "/videos/michelle-obama-power-of-hope-thumbnail.jpg",
  },
  {
    id: "bruce-lee-art-of-dying",
    title: "Bruce Lee – The Art of Dying",
    speaker: "Bruce Lee",
    accent: "Unknown",
    category: "Motivation",
    difficulty: "Medium",
    duration: "21 sec",
    description:
      "Practise Bruce Lee's speech about accepting defeat, freeing your mind, and learning the art of dying.",
    thumbnail:
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "pursuit-interview",
    title: "The Pursuit of Happyness – Job Interview",
    speaker: "Multiple Characters",
    accent: "American",
    category: "Movies",
    difficulty: "Medium",
    duration: "60 sec",
    description:
      "Practise the complete job-interview scene with dialogue from Chris Gardner, the interviewers, Jay, and the woman.",
    thumbnail: "/videos/pursuit-of-happyness-thumbnail.jpg",
  },
  {
    id: "wednesday-enid-argument",
    title: "Wednesday – Wednesday & Enid Argument",
    speaker: "Wednesday and Enid",
    accent: "American",
    category: "Movies",
    difficulty: "Medium",
    duration: "26 sec",
    description:
      "Practise the tense conversation between Wednesday and Enid, switching between both characters or focusing on one.",
    thumbnail:
      "/videos/pursuit-of-happyness-thumbnail.jpg",
  },
  {
    id: "being-single",
    title: "Being Single",
    speaker: "Conversation Clip",
    accent: "American",
    category: "Series",
    difficulty: "Easy",
    duration: "1 min",
    description:
      "Practice natural conversational delivery and everyday expressions.",
    thumbnail:
      "https://images.unsplash.com/photo-1524504388944-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "gossiping-problem",
    title: "The Gossiping Problem",
    speaker: "Conversation Clip",
    accent: "American",
    category: "Series",
    difficulty: "Medium",
    duration: "1 min",
    description:
      "Improve your rhythm, tone, and conversational delivery.",
    thumbnail:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "priyanka-feminist",
    title: "Priyanka Chopra – Feminism & Equality",
    speaker: "Priyanka Chopra",
    accent: "Indian English",
    category: "YouTube",
    difficulty: "Medium",
    duration: "1 min",
    description:
      "Practise confident delivery, clear explanations, and natural emphasis in Priyanka Chopra's response about equality and opportunity.",
    thumbnail: "/videos/priyanka-feminist-thumbnail.jpg",
  },
  {
    id: "twelve-rules-best-version",
    title: "12 Rules to Become the Best Version of Yourself",
    speaker: "Motivational Speaker",
    accent: "Unknown",
    category: "YouTube",
    difficulty: "Medium",
    duration: "57 sec",
    description:
      "Practise motivational speaking with caption-based excerpts from a short talk about becoming the best version of yourself.",
    thumbnail: "/videos/12-rules-thumbnail.jpg",
  },
  {
    id: "small-steps",
    title: "Small Steps, Big Changes",
    speaker: "Inspirational Speech",
    accent: "British",
    category: "Famous Quotes",
    difficulty: "Easy",
    duration: "1 min",
    description:
      "Practise short, meaningful sentences with a natural rhythm.",
    thumbnail:
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=80",
  },

  // TED Talks
  {
    id: "ted-success",
    title: "TED Talk – Success",
    speaker: "TED Talk",
    accent: "Unknown",
    category: "TED Talks",
    difficulty: "Medium",
    duration: "Video",
    description:
      "Watch a TED Talk about success and practise clear speech, rhythm, and confident expression.",
    thumbnail:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ted-money",
    title: "TED Talk – Money",
    speaker: "TED Talk",
    accent: "Unknown",
    category: "TED Talks",
    difficulty: "Medium",
    duration: "Video",
    description:
      "Explore a TED Talk about money while practising listening, speaking, and natural delivery.",
    thumbnail:
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=900&q=80",
  },
];

const categories = [
  "All Clips",
  "Movies",
  "Series",
  "YouTube",
  "Motivation",
  "Famous Quotes",
  "TED Talks",
];

const categoryIcons: Record<string, typeof Film> = {
  Movies: Film,
  Series: Tv,
  YouTube: Video,
  Motivation: Sparkles,
  "Famous Quotes": Quote,
  "TED Talks": Video,
};

export default function ShadowingLibrary() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Clips");
  const [selectedAccent, setSelectedAccent] = useState("All Accents");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All Levels");

  const filteredClips = useMemo(() => {
    return clips.filter((clip) => {
      const matchesSearch =
        clip.title.toLowerCase().includes(search.toLowerCase()) ||
        clip.speaker.toLowerCase().includes(search.toLowerCase()) ||
        clip.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All Clips" ||
        clip.category === selectedCategory;

      const matchesAccent =
        selectedAccent === "All Accents" ||
        clip.accent === selectedAccent;

      const matchesDifficulty =
        selectedDifficulty === "All Levels" ||
        clip.difficulty === selectedDifficulty;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesAccent &&
        matchesDifficulty
      );
    });
  }, [search, selectedCategory, selectedAccent, selectedDifficulty]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};

    clips.forEach((clip) => {
      counts[clip.category] = (counts[clip.category] || 0) + 1;
    });

    return counts;
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFDFC] text-[#264E70]">
      <section className="bg-[#FDEBD3] px-6 py-14 md:px-12">
        <div className="mx-auto max-w-7xl">
          <button
            onClick={() => navigate("/")}
            className="mb-8 rounded-full border-2 border-[#264E70] bg-white px-5 py-2 font-bold transition hover:-translate-y-0.5"
          >
            ← Back to Home
          </button>

          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#BBD4CE] px-4 py-2 text-sm font-bold">
                <Sparkles size={16} />
                Speak · Listen · Repeat
              </div>

              <h1 className="text-4xl font-black leading-tight md:text-6xl">
                Shadowing
                <br />
                <span className="text-[#679186]">Studio</span>
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-8">
                Watch your favourite clips, listen carefully, and repeat
                the dialogue. Improve your speaking rhythm,
                pronunciation, expression, and communication confidence.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="rounded-2xl border-2 border-[#264E70] bg-white px-4 py-3 font-bold">
                  <Play className="mr-2 inline" size={18} />
                  Watch & Repeat
                </div>

                <div className="rounded-2xl border-2 border-[#264E70] bg-[#F9B4AB] px-4 py-3 font-bold">
                  <Mic className="mr-2 inline" size={18} />
                  Speak Out Loud
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=80"
                alt="Movie screen"
                className="h-72 w-full rounded-[32px] border-4 border-[#264E70] object-cover shadow-[8px_8px_0px_#264E70] md:h-96"
              />

              <div className="absolute -bottom-5 -left-3 rounded-2xl border-2 border-[#264E70] bg-[#F9B4AB] px-5 py-3 font-black shadow-[4px_4px_0px_#264E70]">
                Your voice. Your confidence.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <div className="mb-8">
          <h2 className="text-3xl font-black md:text-4xl">
            Explore your favourite clips
          </h2>

          <p className="mt-3 text-[#679186]">
            Choose a category and find something to practise.
          </p>
        </div>

        {/* Category cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.slice(1).map((category) => {
            const Icon = categoryIcons[category];
            const count = categoryCounts[category] || 0;

            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-3xl border-2 border-[#264E70] p-5 text-left transition hover:-translate-y-1 hover:shadow-[4px_4px_0px_#264E70] ${
                  selectedCategory === category
                    ? "bg-[#F9B4AB]"
                    : "bg-white"
                }`}
              >
                <Icon size={28} className="mb-3" />

                <div className="font-black">{category}</div>

                <div className="mt-1 text-sm opacity-70">
                  {count} clips
                </div>
              </button>
            );
          })}
        </div>

        {/* Search and filters */}
        <div className="mb-8 rounded-3xl border-2 border-[#264E70] bg-[#BBD4CE] p-5 md:p-6">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="relative md:col-span-2">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2"
                size={20}
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search clips or speakers..."
                className="w-full rounded-2xl border-2 border-[#264E70] bg-white py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-[#F9B4AB]"
              />
            </div>

            <select
              value={selectedAccent}
              onChange={(e) => setSelectedAccent(e.target.value)}
              className="rounded-2xl border-2 border-[#264E70] bg-white px-4 py-3 font-semibold outline-none"
            >
              <option>All Accents</option>
              <option>American</option>
              <option>British</option>
              <option>Indian English</option>
              <option>Unknown</option>
            </select>

            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="rounded-2xl border-2 border-[#264E70] bg-white px-4 py-3 font-semibold outline-none"
            >
              <option>All Levels</option>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>
        </div>

        {/* Category tabs */}
        <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 rounded-full border-2 border-[#264E70] px-5 py-3 font-bold transition ${
                selectedCategory === category
                  ? "bg-[#264E70] text-white"
                  : "bg-white hover:bg-[#FDEBD3]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Clip results */}
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-2xl font-black">
            {selectedCategory === "All Clips"
              ? "All Clips"
              : selectedCategory}
          </h3>

          <span className="rounded-full bg-[#FDEBD3] px-4 py-2 text-sm font-bold">
            {filteredClips.length} clips
          </span>
        </div>

        {filteredClips.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredClips.map((clip) => (
              <div
                key={clip.id}
                className="overflow-hidden rounded-[28px] border-2 border-[#264E70] bg-white transition hover:-translate-y-1 hover:shadow-[6px_6px_0px_#264E70]"
              >
                <div className="relative">
                  <img
                    src={clip.thumbnail}
                    alt={clip.title}
                    className="h-52 w-full object-cover"
                  />

                  <div className="absolute left-3 top-3 rounded-full border border-[#264E70] bg-[#FDEBD3] px-3 py-1 text-xs font-black">
                    {clip.category}
                  </div>

                  <div className="absolute bottom-3 right-3 rounded-lg bg-[#264E70] px-3 py-1 text-sm font-bold text-white">
                    {clip.duration}
                  </div>
                </div>

                <div className="p-5">
                  <div className="mb-2 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#BBD4CE] px-3 py-1 text-xs font-bold">
                      {clip.accent}
                    </span>

                    <span className="rounded-full bg-[#F9B4AB] px-3 py-1 text-xs font-bold">
                      {clip.difficulty}
                    </span>
                  </div>

                  <h3 className="text-xl font-black">{clip.title}</h3>

                  <p className="mt-1 text-sm font-semibold opacity-70">
                    {clip.speaker}
                  </p>

                  <p className="mt-3 min-h-[48px] text-sm leading-6">
                    {clip.description}
                  </p>

                  <button
                    onClick={() =>
                      navigate(`/shadowing/practice/${clip.id}`)
                    }
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#264E70] bg-[#F9B4AB] px-4 py-3 font-black transition hover:bg-[#FDEBD3]"
                  >
                    <Play size={18} />
                    Start Shadowing
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-[28px] border-2 border-dashed border-[#264E70] bg-[#FDEBD3] px-6 py-16 text-center">
            <Sparkles size={40} className="mx-auto mb-4" />

            <h3 className="text-2xl font-black">
              More clips coming soon!
            </h3>

            <p className="mx-auto mt-3 max-w-lg">
              We haven't added clips to this category yet.
              More movies, series, YouTube videos, TED Talks,
              and quotes will be added to your Shadowing Studio.
            </p>

            <button
              onClick={() => setSelectedCategory("All Clips")}
              className="mt-6 rounded-2xl border-2 border-[#264E70] bg-white px-6 py-3 font-black hover:bg-[#BBD4CE]"
            >
              Explore all clips
            </button>
          </div>
        )}

        {/* Closing section */}
        <div className="mt-12 rounded-[28px] border-2 border-[#264E70] bg-[#F9B4AB] p-8 text-center">
          <Heart size={32} className="mx-auto mb-3" />

          <h3 className="text-2xl font-black">
              Your next step towards confident communication starts here!
            </h3>

            <p className="mx-auto mt-3 max-w-2xl leading-7">
              Keep practising, listen carefully, and let every conversation
              help you become a more confident speaker.
            </p>
          </div>
      </section>
    </div>
  );
}
