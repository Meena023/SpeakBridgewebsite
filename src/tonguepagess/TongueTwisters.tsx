import "./TongueTwisters.css";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Search,
  Volume2,
  Mic,
  Square,
  RotateCcw,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";

type TongueTwister = {
  id: number;
  text: string;
  sounds: string;
  difficulty: string;
};

const starters: TongueTwister[] = [
  { id: 1, text: "She sells silly seashells by the seashore, but seashells seldom sell in snow.", sounds: "S / SH", difficulty: "Easy" },
  { id: 2, text: "Peter Piper picked a peck of pickled peppers.", sounds: "P", difficulty: "Easy" },
  { id: 3, text: "Red lorry, yellow lorry, red lorry, yellow lorry.", sounds: "R / L", difficulty: "Easy" },
  { id: 4, text: "Unique New York, unique New York, you know you need unique New York.", sounds: "N / Y", difficulty: "Medium" },
  { id: 5, text: "Six slippery snails slid slowly seaward.", sounds: "S", difficulty: "Easy" },
  { id: 6, text: "Betty Botter bought some butter, but the butter Betty Botter bought was bitter.", sounds: "B", difficulty: "Medium" },
  { id: 7, text: "A proper copper coffee pot.", sounds: "P / C", difficulty: "Easy" },
  { id: 8, text: "Truly rural, truly rural, truly rural.", sounds: "R", difficulty: "Medium" },
  { id: 9, text: "Three free throws for three friends.", sounds: "TH / F", difficulty: "Easy" },
  { id: 10, text: "Fresh fried fish, fresh fried fish, fried fresh fish.", sounds: "F / SH", difficulty: "Easy" },
  { id: 11, text: "How much wood would a woodchuck chuck if a woodchuck could chuck wood?", sounds: "W", difficulty: "Medium" },
  { id: 12, text: "Black background, brown background.", sounds: "B", difficulty: "Easy" },
  { id: 13, text: "Which witch wished which wicked wish?", sounds: "W / CH", difficulty: "Medium" },
  { id: 14, text: "Four furious friends fought for the phone.", sounds: "F", difficulty: "Easy" },
  { id: 15, text: "Crisp crusts crackle and crunch.", sounds: "CR / C", difficulty: "Easy" },
  { id: 16, text: "The thirty-three thieves thought that they thrilled the throne.", sounds: "TH", difficulty: "Hard" },
  { id: 17, text: "Lesser leather never weathered wetter weather.", sounds: "L / TH", difficulty: "Hard" },
  { id: 18, text: "Can you can a can as a canner can can a can?", sounds: "C / K", difficulty: "Medium" },
  { id: 19, text: "A big black bug bit a big black bear.", sounds: "B", difficulty: "Easy" },
  { id: 20, text: "Six sleek swans swam swiftly south.", sounds: "S / SW", difficulty: "Medium" },
  { id: 21, text: "Rolling red roses rapidly roll around.", sounds: "R", difficulty: "Medium" },
  { id: 22, text: "Tiny turtles take ten tiny steps.", sounds: "T", difficulty: "Easy" },
  { id: 23, text: "Seven silly sailors sailed silently.", sounds: "S", difficulty: "Easy" },
  { id: 24, text: "Larry's lizard loves licking lemon lollipops.", sounds: "L", difficulty: "Easy" },
  { id: 25, text: "Greedy goats gobbled green grass.", sounds: "G", difficulty: "Easy" },
  { id: 26, text: "Brave brown bears bake blueberry bread.", sounds: "B", difficulty: "Easy" },
  { id: 27, text: "Charming Charlie chewed cheerful cherries.", sounds: "CH", difficulty: "Easy" },
  { id: 28, text: "Five funny frogs flew from France.", sounds: "F", difficulty: "Easy" },
  { id: 29, text: "Snappy snakes sneak silently through snow.", sounds: "S / SN", difficulty: "Medium" },
  { id: 30, text: "Round and round the rugged rocks the ragged rascal ran.", sounds: "R", difficulty: "Hard" },
];

const extras = [
  ["Slimy slugs slowly slide sideways.", "S", "Easy"],
  ["Clumsy clowns clean cloudy clocks.", "CL", "Easy"],
  ["Purple parrots proudly play piano.", "P", "Easy"],
  ["Wobbly wheels whisper while winding.", "W", "Medium"],
  ["Fluffy foxes follow flying feathers.", "F", "Easy"],
  ["Seven shiny shoes shine softly.", "SH", "Easy"],
  ["Three thick threads tangled together.", "TH", "Medium"],
  ["Quick queens quietly question quirky quails.", "Q", "Medium"],
  ["Bright blue balloons burst bravely.", "B", "Easy"],
  ["Little Lily likes little lilac leaves.", "L", "Easy"],
  ["Green grapes grow gradually.", "G", "Easy"],
  ["Clever crabs crawl across cracked cliffs.", "CR", "Medium"],
  ["Twelve twins twirled twelve twigs.", "TW", "Medium"],
  ["Chilly children cheerfully choose chocolate.", "CH", "Easy"],
  ["Smooth stones sit silently beside streams.", "S", "Easy"],
  ["Three thoughtful thinkers think thoroughly.", "TH", "Medium"],
  ["Rough roads rarely run right.", "R", "Medium"],
  ["Busy bees buzz by blue bushes.", "B / Z", "Easy"],
  ["Flipping flapjacks frightens fluffy frogs.", "F", "Medium"],
  ["Crispy crackers crumble crookedly.", "CR", "Easy"],
];

const tongueTwisters: TongueTwister[] = [
  ...starters,
  ...extras.map((item, i) => ({
    id: starters.length + i + 1,
    text: item[0],
    sounds: item[1],
    difficulty: item[2],
  })),
];

const STORAGE_KEY = "speakbridge-practised-tongue-twisters";

export default function TongueTwisters() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [practiceFilter, setPracticeFilter] = useState("All");
  const [recording, setRecording] = useState<number | null>(null);
  const [recordings, setRecordings] = useState<Record<number, string>>({});
  const [playing, setPlaying] = useState<number | null>(null);

  // Load practised items from browser storage
  const [practised, setPractised] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save practised items whenever the list changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(practised));
  }, [practised]);

  const togglePractised = (id: number) => {
    setPractised((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const filtered = tongueTwisters.filter((item) => {
    const matchesSearch =
      item.text.toLowerCase().includes(search.toLowerCase()) ||
      item.sounds.toLowerCase().includes(search.toLowerCase());

    const matchesDifficulty =
      filter === "All" || item.difficulty === filter;

    const matchesPractice =
      practiceFilter === "All" ||
      (practiceFilter === "Practised" && practised.includes(item.id)) ||
      (practiceFilter === "Not Practised" && !practised.includes(item.id));

    return matchesSearch && matchesDifficulty && matchesPractice;
  });

  const listen = (item: TongueTwister) => {
    if (!("speechSynthesis" in window)) {
      alert("Speech playback is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(item.text);
    utterance.rate = 0.85;
    utterance.pitch = 1;

    utterance.onstart = () => setPlaying(item.id);
    utterance.onend = () => setPlaying(null);
    utterance.onerror = () => setPlaying(null);

    window.speechSynthesis.speak(utterance);
  };

  const startRecording = async (id: number) => {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      alert("Microphone recording is not supported in this browser.");
      return;
    }

    if (recording !== null) {
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, {
          type: mediaRecorder.mimeType || "audio/webm",
        });
        const url = URL.createObjectURL(blob);

        setRecordings((previous) => {
          if (previous[id]) URL.revokeObjectURL(previous[id]);
          return { ...previous, [id]: url };
        });

        stream.getTracks().forEach((track) => track.stop());
        setRecording(null);
      };

      mediaRecorder.start();
      setRecording(id);

      (window as any).__speakbridgeStopRecording = () => {
        if (mediaRecorder.state !== "inactive") mediaRecorder.stop();
      };

      (window as any).__speakbridgeRecorder = mediaRecorder;
    } catch {
      alert("Please allow microphone access in your browser settings.");
    }
  };

  const stopRecording = () => {
    const recorder = (window as any).__speakbridgeRecorder;

    if (recorder && recorder.state !== "inactive") {
      recorder.stop();
    }
  };

  return (
    <div className="tt-page">
      <header className="tt-nav">
        <button
          className="tt-back"
          onClick={() => (window.location.href = "/")}
        >
          <ArrowLeft size={20} /> Back to Home
        </button>

        <div className="tt-brand">SpeakBridge</div>
        <div className="tt-nav-label">SPEAKING PRACTICE</div>
      </header>

      <section className="tt-hero">
        <span className="tt-eyebrow">YOUR DAILY SPEECH WORKOUT</span>
        <h1>Tongue Twisters</h1>
        <p>
          Train your tongue, sharpen your clarity and have fun
          with the power of words.
        </p>
      </section>

      <section className="tt-tip">
        <div className="tt-tip-icon">
          <Lightbulb size={28} />
        </div>

        <div>
          <h3>Speech clarity challenge</h3>
          <p>
            A traditional exercise is to practise slowly with a pen held
            gently between your front teeth. Use a clean pen with a cap,
            hold it lightly, never bite down, and stop if uncomfortable.
            Do not use this technique while recording, speaking loudly
            or if it affects your breathing. Practise normally afterward
            to notice the difference in articulation.
          </p>
        </div>
      </section>

      {/* Search and difficulty filters */}
      <section className="tt-controls">
        <div className="tt-search">
          <Search size={20} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tongue twisters or sounds..."
          />
        </div>

        <div className="tt-filters">
          {["All", "Easy", "Medium", "Hard"].map((level) => (
            <button
              key={level}
              className={filter === level ? "tt-filter active" : "tt-filter"}
              onClick={() => setFilter(level)}
            >
              {level}
            </button>
          ))}
        </div>
      </section>

      {/* Practised status filters */}
      <section
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          alignItems: "center",
          margin: "20px 0",
        }}
      >
        <span style={{ fontWeight: 800 }}>Practice progress:</span>

        {["All", "Not Practised", "Practised"].map((status) => (
          <button
            key={status}
            className={
              practiceFilter === status ? "tt-filter active" : "tt-filter"
            }
            onClick={() => setPracticeFilter(status)}
          >
            {status}
          </button>
        ))}
      </section>

      {/* Progress summary */}
      <div className="tt-count">
        Showing {filtered.length} tongue twisters · Practised {practised.length} of{" "}
        {tongueTwisters.length}
      </div>

      <section className="tt-list">
        {filtered.map((item) => {
          const isPractised = practised.includes(item.id);

          return (
            <article
              className={`tt-card ${isPractised ? "tt-card-practised" : ""}`}
              key={item.id}
              style={
                isPractised
                  ? {
                      border: "2px solid #679186",
                      background: "#f0f7f4",
                    }
                  : undefined
              }
            >
              <div className="tt-card-top">
                <span className="tt-number">
                  #{String(item.id).padStart(3, "0")}
                </span>

                <span className="tt-level">{item.difficulty}</span>
              </div>

              {isPractised && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#679186",
                    fontWeight: 800,
                    marginBottom: "12px",
                  }}
                >
                  <CheckCircle2 size={18} />
                  Practised
                </div>
              )}

              <h2>{item.text}</h2>

              <div className="tt-sounds">
                Focus sounds: <strong>{item.sounds}</strong>
              </div>

              <div className="tt-actions">
                <button className="tt-listen" onClick={() => listen(item)}>
                  <Volume2 size={18} />
                  {playing === item.id ? "Playing..." : "Listen"}
                </button>

                {recording === item.id ? (
                  <button
                    className="tt-record recording"
                    onClick={stopRecording}
                  >
                    <Square size={18} />
                    Stop Recording
                  </button>
                ) : (
                  <button
                    className="tt-record"
                    disabled={recording !== null}
                    onClick={() => startRecording(item.id)}
                  >
                    <Mic size={18} />
                    Record
                  </button>
                )}
              </div>

              {/* Mark as practised / undo */}
              <button
                onClick={() => togglePractised(item.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  width: "100%",
                  marginTop: "12px",
                  padding: "12px 16px",
                  borderRadius: "14px",
                  border: "2px solid #679186",
                  background: isPractised ? "#679186" : "#ffffff",
                  color: isPractised ? "#ffffff" : "#264E70",
                  fontWeight: 800,
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                <CheckCircle2 size={18} />
                {isPractised ? "Mark as Not Practised" : "Mark as Practised"}
              </button>

              {recordings[item.id] && (
                <div className="tt-playback">
                  <p>Your recording</p>
                  <audio controls src={recordings[item.id]} />

                  <button
                    className="tt-reset"
                    onClick={() =>
                      setRecordings((previous) => {
                        URL.revokeObjectURL(previous[item.id]);
                        const updated = { ...previous };
                        delete updated[item.id];
                        return updated;
                      })
                    }
                  >
                    <RotateCcw size={16} /> Remove recording
                  </button>
                </div>
              )}
            </article>
          );
        })}

        {filtered.length === 0 && (
          <div className="tt-empty">
            No tongue twisters found. Try a different search or filter.
          </div>
        )}
      </section>

      <footer className="tt-footer">
        <h3>Every word makes you stronger.</h3>
        <p>Speak boldly. Practise daily. Build confidence.</p>
      </footer>
    </div>
  );
}