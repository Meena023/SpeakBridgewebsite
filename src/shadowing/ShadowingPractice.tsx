
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Play,
  Pause,
  Volume2,
  CheckCircle2,
  Headphones,
  RotateCcw,
  Video,
  Clock,
  Target,
  Mic,
  Square,
  Trash2,
} from "lucide-react";

type TranscriptLine = {
  text: string;
  start: number;
  end: number;
  /** Add a speaker name (or Character 1, Character 2, etc.) for multi-character movie dialogue. */
  speaker?: string;
};

type PracticeClip = {
  id: string;
  title: string;
  speaker: string;
  accent: string;
  category: string;
  level: string;
  youtubeId?: string;
  localVideo?: string;
  duration: number;
  transcript: TranscriptLine[];
};

type YTPlayer = {
  getCurrentTime: () => number;
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  destroy: () => void;
};

type YTApi = {
  Player: new (
    elementId: string,
    options: {
      videoId: string;
      playerVars?: Record<string, number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
      };
    }
  ) => YTPlayer;
};

declare global {
  interface Window {
    YT?: YTApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const practiceClips: PracticeClip[] = [
  {
    id: "muniba-mazari-accept-the-way-you-are",
    title: "Muniba Mazari – Accept The Way You Are",
    speaker: "Muniba Mazari",
    accent: "Indian English",
    category: "Motivation",
    level: "Medium",
    localVideo: "/videos/muniba-mazari-accept-the-way-you-are.mp4",
    duration: 24.18,
    transcript: [
      { text: "I always say one thing,", start: 0, end: 1 },
      { text: "that I have stopped worrying about the things that I have lost,", start: 2, end: 4 },
      { text: "the people that I have lost.", start: 5, end: 6 },
      { text: "Things and people who are meant to be with me are with me.", start: 7, end: 10 },
      { text: "And sometimes,", start: 11, end: 12 },
      { text: "somebody's absence make you a better person.", start: 13, end: 16 },
      { text: "So when you accept yourself the way you are,", start: 17, end: 19 },
      { text: "the world recognizes you.", start: 19, end: 21 },
      { text: "It all starts from within.", start: 22, end: 24 },
    ],
  },
  {
    id: "nick-vujicic-you-may-have-arms-and-legs",
    title: "Nick Vujicic – You May Have Arms and Legs",
    speaker: "Nick Vujicic",
    accent: "American",
    category: "Motivation",
    level: "Medium",
    localVideo: "/videos/nick-vujicic-you-may-have-arms-and-legs.mp4",
    duration: 28.99,
    transcript: [
      { text: "The first thing I want you to take away from today is this:", start: 0, end: 3 },
      { text: "You will have good days and you'll have bad days.", start: 3, end: 6 },
      { text: "You may have arms and legs,", start: 6, end: 9 },
      { text: "but unless you know three things:", start: 9, end: 11 },
      { text: "Number one: Who are you and what your value is?", start: 11, end: 14 },
      { text: "Number two: What is your purpose here in life?", start: 14, end: 17 },
      { text: "And number three: What is your destiny when you're done here?", start: 17, end: 20 },
      { text: "If you don't know the answers of any of those three questions,", start: 22, end: 25 },
      { text: "you're more disabled than I.", start: 25, end: 28 },
    ],
  },
  {
    id: "michelle-obama-power-of-hope",
    title: "Michelle Obama – The Power of Hope",
    speaker: "Michelle Obama",
    accent: "American",
    category: "Motivation",
    level: "Medium",
    localVideo: "/videos/michelle-obama-power-of-hope.mp4",
    duration: 23.22,
    transcript: [
      {
        text: "When you are struggling and you start thinking about giving up,",
        start: 0,
        end: 3,
      },
      {
        text: "I want you to remember the power of hope,",
        start: 3,
        end: 6,
      },
      {
        text: "the belief that something better is always possible if you're willing to work for it and fight for it.",
        start: 6,
        end: 12,
      },
      {
        text: "Our hope that if we work hard enough and believe in ourselves, then we can be whatever we dream",
        start: 12,
        end: 19,
      },
      {
        text: "regardless of the limitations that others may place on us.",
        start: 19,
        end: 23,
      },
    ],
  },
  {
    id: "bruce-lee-art-of-dying",
    title: "Bruce Lee – The Art of Dying",
    speaker: "Bruce Lee",
    accent: "Unknown",
    category: "Motivation",
    level: "Medium",
    localVideo: "/videos/bruce-lee-on-learn-the-art-of-dying.mp4",
    duration: 21,
    transcript: [
      { text: "Like everyone else,", start: 0, end: 1 },
      { text: "you want to learn the way to win,", start: 1, end: 4 },
      { text: "but never to accept the way to lose,", start: 5, end: 8 },
      { text: "to accept defeat.", start: 8, end: 10 },
      { text: "To learn to die is to be liberated from it.", start: 10, end: 13 },
      { text: "So when tomorrow comes, you must free your ambitious mind", start: 13, end: 19 },
      { text: "and learn the art of dying.", start: 19, end: 21 },
    ],
  },
  {
    id: "pursuit-interview",
    title: "The Pursuit of Happyness – Job Interview",
    speaker: "Chris Gardner",
    accent: "American",
    category: "Movies",
    level: "Medium",
    localVideo: "/videos/the-pursuit-of-happyness.mp4",
    duration: 60,
    transcript: [
      { text: "Chris Gardner?", start: 0, end: 1, speaker: "Woman" },
      { text: "Chris Gardner, good morning.", start: 1, end: 2, speaker: "Chris Gardner" },
      { text: "Chris Gardner.", start: 2, end: 3, speaker: "Interviewer 1" },
      { text: "Chris Gardner.", start: 3, end: 4, speaker: "Chris Gardner" },
      { text: "I've been sitting out there for the last half hour and I wanted to come up with a story that would explain my being here dressed like this.", start: 5, end: 11, speaker: "Chris Gardner" },
      { text: "I couldn't think of anything, so the truth is I was arrested for failure to pay parking tickets.", start: 11, end: 15, speaker: "Chris Gardner" },
      { text: "And I ran all the way here from the Polk station, the police station.", start: 15, end: 18, speaker: "Chris Gardner" },
      { text: "Jay says you're pretty determined and you want to learn this business.", start: 18, end: 21, speaker: "Interviewer 1" },
      { text: "Yes, sir. I want to learn this business.", start: 21, end: 23, speaker: "Chris Gardner" },
      { text: "He said you're smart. First in your class, school, high school?", start: 23, end: 27, speaker: "Interviewer 1" },
      { text: "Yes, sir.", start: 27, end: 27.5, speaker: "Chris Gardner" },
      { text: "How many are in the class?", start: 27.5, end: 28, speaker: "Interviewer 1" },
      { text: "Uh, twelve.", start: 28, end: 29, speaker: "Chris Gardner" },
      { text: "It's a small town.", start: 29, end: 30, speaker: "Interviewer 1" },
      { text: "I'll say.", start: 30, end: 31, speaker: "Interviewer 1" },
      { text: "Can I say something?", start: 31, end: 31.5, speaker: "Chris Gardner" },
      { text: "I'm the type of person, if you ask me a question and I don't know the answer, I'm going to tell you that I don't know.", start: 31.5, end: 36, speaker: "Chris Gardner" },
      { text: "But I bet you what, I know how to find the answer.", start: 36, end: 37, speaker: "Chris Gardner" },
      { text: "And I will find the answer.", start: 37, end: 38, speaker: "Chris Gardner" },
      { text: "Jay?", start: 39, end: 39.5, speaker: "Interviewer 1" },
      { text: "Yes, sir.", start: 39.5, end: 40, speaker: "Jay" },
      { text: "How many times have you seen Chris?", start: 40, end: 42, speaker: "Interviewer 1" },
      { text: "Does he ever dress like this?", start: 42, end: 43, speaker: "Interviewer 1" },
      { text: "No, jacket and tie.", start: 43, end: 45, speaker: "Jay" },
      { text: "Chris, if a guy walked in for an interview without a shirt on and I hired him, what would you say?", start: 45, end: 51, speaker: "Interviewer 1" },
      { text: "He must have had on some really nice pants.", start: 51, end: 54, speaker: "Chris Gardner" },
    ],
  },
  {
    id: "wednesday-enid-argument",
    title: "Wednesday – Wednesday & Enid Argument",
    speaker: "Wednesday and Enid",
    accent: "American",
    category: "Movies",
    level: "Medium",
    localVideo: "/videos/wednesday-enid-argument.mp4",
    duration: 26.32,
    transcript: [
      { text: "I already apologized.", start: 0, end: 1, speaker: "Wednesday" },
      { text: "It's over.", start: 1, end: 4, speaker: "Wednesday" },
      { text: "Over?", start: 4, end: 6, speaker: "Enid" },
      { text: "Tonight was just the icing on the birthday cake you couldn't even be bothered to cut.", start: 6, end: 9, speaker: "Enid" },
      { text: "You'll use anyone to get what you want, even if it means putting them in danger.", start: 9, end: 13, speaker: "Enid" },
      { text: "We could have died tonight because of your stupid obsession.", start: 13, end: 16, speaker: "Wednesday" },
      { text: "But we didn't.", start: 16, end: 17, speaker: "Wednesday" },
      { text: "Now I'm one step closer to solving this case.", start: 17, end: 19, speaker: "Wednesday" },
      { text: "That is what is important.", start: 19, end: 21, speaker: "Wednesday" },
      { text: "I've tried really, really, really hard to be your friend.", start: 21, end: 26, speaker: "Enid" },
    ],
  },
  {
    id: "being-single",
    title: "Being Single",
    speaker: "Conversation Clip",
    accent: "American",
    category: "Conversation",
    level: "Easy",
    duration: 60,
    transcript: [
      { text: "What is it like being single?", start: 0, end: 8 },
      { text: "I'd like it. I like", start: 8, end: 15 },
      { text: "starting each day with a sense of possibility.", start: 15, end: 25 },
      { text: "And I'm optimistic", start: 25, end: 32 },
      { text: "because every day I get a little more desperate", start: 32, end: 45 },
      { text: "and desperate situations yield the quickest results.", start: 45, end: 60 },
    ],
  },
  {
    id: "gossiping-problem",
    title: "Gossiping Problem",
    speaker: "Conversation Clip",
    accent: "American",
    category: "Conversation",
    level: "Medium",
    duration: 60,
    transcript: [
      { text: "Sometimes conversations can take an unexpected turn.", start: 0, end: 20 },
      { text: "We hear something interesting and want to share it.", start: 20, end: 40 },
      { text: "But the way we communicate makes all the difference.", start: 40, end: 60 },
    ],
  },
  {
    id: "believe-in-yourself",
    title: "Believe in Yourself",
    speaker: "Inspirational Speaker",
    accent: "American",
    category: "YouTube",
    level: "Easy",
    duration: 60,
    transcript: [
      { text: "Believe in the abilities you already have.", start: 0, end: 20 },
      { text: "Give yourself permission to try something new.", start: 20, end: 40 },
      { text: "Confidence grows every time you take action.", start: 40, end: 60 },
    ],
  },
  {
    id: "small-steps",
    title: "Small Steps Matter",
    speaker: "Inspirational Speech",
    accent: "British",
    category: "Famous Quotes",
    level: "Easy",
    duration: 60,
    transcript: [
      { text: "Small steps can lead to remarkable changes.", start: 0, end: 20 },
      { text: "Consistency is more important than perfection.", start: 20, end: 40 },
      { text: "Keep going, even if progress feels slow.", start: 40, end: 60 },
    ],
  },
  {
    id: "daily-conversation",
    title: "A Daily Conversation",
    speaker: "Two Speakers",
    accent: "British",
    category: "Conversation",
    level: "Easy",
    duration: 60,
    transcript: [
      { text: "How was your day?", start: 0, end: 15 },
      { text: "It was quite busy, but not too bad.", start: 15, end: 30 },
      { text: "I managed to finish most of my work.", start: 30, end: 45 },
      { text: "What about you?", start: 45, end: 60 },
    ],
  },


  {
    id: "priyanka-feminist",
    title: "Priyanka Chopra – Feminism & Equality",
    speaker: "Priyanka Chopra",
    accent: "Indian English",
    category: "YouTube",
    level: "Medium",
    localVideo: "/videos/priyanka-feminist.mp4",
    duration: 60,
    transcript: [
      { text: "For some stupidity of a boy, a girl gives a slap. As a feminist, I haven't seen you ever complaining against the abuse of a man. Where is your equality?", start: 0, end: 17 },
      { text: "Can I answer that? Can I please answer it?", start: 17, end: 20 },
      { text: "Because physiologically, men and women are different, sir. There's no debate about it.", start: 20, end: 26 },
      { text: "Equality is not about physics. Oh my God, this is so basic. We have to get into it, okay?", start: 26, end: 31 },
      { text: "When we talk about equality and opportunity, we talk about cerebral opportunity.", start: 31, end: 36 },
      { text: "We're not saying I want to be able to be 200 pounds like a man and beat the shit out of somebody else. We're not saying that.", start: 36, end: 42 },
      { text: "We're saying you get the ability to get the job, to be the CEO,", start: 42, end: 46 },
      { text: "and nobody questions when you're driven at 50 and have three children, how you're managing it all. Don't question me.", start: 46, end: 52 },
      { text: "That's what I'm saying. I can be a CEO and a mother.", start: 52, end: 55 },
      { text: "So when a girl slaps a guy when he eve-teases her, he deserves it.", start: 55, end: 60 },
    ],
  },
  {
    id: "twelve-rules-best-version",
    title: "12 Rules to Become the Best Version of Yourself",
    speaker: "Motivational Speaker",
    accent: "Unknown",
    category: "YouTube",
    level: "Medium",
    localVideo: "/videos/12-rules.mp4",
    duration: 57,
    transcript: [
      { text: "12 rules of becoming the best version of yourself. There's only one you, I'm talking about the core of you who you are inside.", start: 0, end: 8 },
      { text: "Rule number two being fearless, let your dreams fly.", start: 8, end: 11 },
      { text: "Rule number three is you have never arrived enough to explore new opportunities.", start: 11, end: 16 },
      { text: "Rule number four, be greedy, be greedy for your ambitions, be hungry for it.", start: 16, end: 20 },
      { text: "Rule number five, do not compromise, do not settle on your dreams.", start: 20, end: 25 },
      { text: "Rule number six, fail, fail, fail again and then rise like a phoenix.", start: 25, end: 29 },
      { text: "Rule number seven, be bold and take these risks.", start: 29, end: 34 },
      { text: "Rule number eight, surround yourself with the right people who do not stab you in the back.", start: 34, end: 39 },
      { text: "Rule number nine, you can never please everyone all the time.", start: 39, end: 43 },
      { text: "Rule number ten, don't take yourself too seriously, we're not making rockets, calm down, have fun.", start: 43, end: 48 },
      { text: "Rule number eleven, give back.", start: 48, end: 50 },
      { text: "And finally, the most important one, rule number twelve, don't ever forget your roots and where you came from.", start: 50, end: 57 },
    ],
  },

  // TED videos stored in the public/videos folder
  {
    id: "ted-success",
    title: "TED Talk – Success",
    speaker: "TED Talk",
    accent: "Unknown",
    category: "TED Talks",
    level: "Medium",
    localVideo: "/videos/ted-success.mp4",
    duration: 0,
    transcript: [],
  },
  {
    id: "ted-money",
    title: "TED Talk – Money",
    speaker: "TED Talk",
    accent: "Unknown",
    category: "TED Talks",
    level: "Medium",
    localVideo: "/videos/ted-money.mp4",
    duration: 58,
    transcript: [
      { text: `We've all heard the saying, "Money doesn't buy happiness."`, start: 0, end: 3 },
      { text: `The best data suggests that money protects against sadness, but doesn't buy joy.`, start: 3, end: 7 },
      { text: `But luckily for us, just like people who are physically fit,`, start: 9, end: 13 },
      { text: `the "time rich" among us make small, simple decisions`, start: 13, end: 16 },
      { text: `in their everyday lives that allow them to have more and better time.`, start: 16, end: 20 },
      { text: `Time is hard to account for.`, start: 20, end: 23 },
      { text: `It is easily spent,`, start: 23, end: 25 },
      { text: `squandered, stolen, and lost.`, start: 25, end: 29 },
      { text: `To overcome our overwhelming feelings of time poverty, we need to start shifting our attention`, start: 29, end: 34 },
      { text: `away from work and making money`, start: 34, end: 38 },
      { text: `to having more and better time.`, start: 39, end: 42 },
      { text: `Such as by savoring our daily experiences,`, start: 42, end: 46 },
      { text: `planning for our time as carefully as we plan our money,`, start: 46, end: 50 },
      { text: `and holding ourselves accountable,`, start: 50, end: 54 },
      { text: `such as by creating "time affluence to-do lists".`, start: 54, end: 58 },
    ],
  },
];

function formatTime(seconds: number) {
  const safeSeconds = Math.max(0, Math.floor(seconds || 0));
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

function VoiceRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingUrl, setRecordingUrl] = useState<string | null>(null);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [recorderError, setRecorderError] = useState("");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);


  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (recordingUrl) URL.revokeObjectURL(recordingUrl);
    };
  }, [recordingUrl]);


  const startRecording = async () => {
    setRecorderError("");
    setRecordingSeconds(0);
    if (recordingUrl) {
      URL.revokeObjectURL(recordingUrl);
      setRecordingUrl(null);
    }

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setRecorderError("Voice recording is not supported in this browser. Try Chrome or Edge.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        const url = URL.createObjectURL(blob);
        setRecordingUrl(url);
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
      };

      recorder.start();
      setIsRecording(true);
      timerRef.current = window.setInterval(() => setRecordingSeconds((seconds) => seconds + 1), 1000);
    } catch (error) {
      setRecorderError("Microphone access was blocked or unavailable. Allow microphone access in your browser and try again.");
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };


  const stopRecording = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") recorder.stop();
    setIsRecording(false);
  };


  const deleteRecording = () => {
    if (recordingUrl) URL.revokeObjectURL(recordingUrl);
    setRecordingUrl(null);
    setRecordingSeconds(0);
    setRecorderError("");
  };


  return (
    <section className="mt-8 rounded-3xl border-2 border-[#BBD4CE] bg-white p-5 shadow-sm md:p-7">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#BBD4CE]/40 text-[#264E70]">
          <Mic size={24} />
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-[#264E70] md:text-2xl">Your Speaking Recording</h2>
          <p className="mt-1 text-sm leading-6 text-[#64748b]">Record yourself repeating the speaker. Listen back and notice your clarity, pace, and confidence.</p>
        </div>
      </div>


      <div className="mt-5 flex flex-wrap items-center gap-3">
        {!isRecording ? (
          <button
            onClick={startRecording}
            className="inline-flex items-center gap-2 rounded-xl bg-[#264E70] px-5 py-3 font-bold text-white hover:bg-[#679186]"
          >
            <Mic size={18} /> {recordingUrl ? "Record Again" : "Start Recording"}
          </button>
        ) : (
          <button
            onClick={stopRecording}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F9B4AB] px-5 py-3 font-bold text-[#264E70]"
          >
            <Square size={17} fill="currentColor" /> Stop Recording
          </button>
        )}

        {recordingUrl && !isRecording && (
          <button
            onClick={deleteRecording}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#BBD4CE] px-4 py-3 font-bold text-[#264E70] hover:bg-[#BBD4CE]/30"
          >
            <Trash2 size={17} /> Delete Recording
          </button>
        )}
      </div>


      {isRecording && (
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F9B4AB]/25 px-4 py-3 text-sm font-bold text-[#264E70]">
          <span className="h-3 w-3 animate-pulse rounded-full bg-red-500" /> Recording in progress · {formatTime(recordingSeconds)}
        </div>
      )}


      {recordingUrl && !isRecording && (
        <div className="mt-5 rounded-2xl bg-[#BBD4CE]/20 p-4">
          <p className="mb-3 font-bold text-[#264E70]">Your recording · {formatTime(recordingSeconds)}</p>
          <audio controls src={recordingUrl} className="w-full" />
          <p className="mt-2 text-xs text-[#64748b]">Use the audio player to listen to your recording.</p>
        </div>
      )}


      {recorderError && (
        <p role="alert" className="mt-4 rounded-xl bg-[#F9B4AB]/25 p-3 text-sm font-medium text-[#264E70]">{recorderError}</p>
      )}
    </section>
  );
}


export default function ShadowingPractice() {
  const { clipId } = useParams();
  const navigate = useNavigate();

  const clip = practiceClips.find((item) => item.id === clipId);

  const playerRef = useRef<YTPlayer | null>(null);
  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const listenSequenceRef = useRef<number | null>(null);
  const repeatOnlyRef = useRef(false);

  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const [playerReady, setPlayerReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [completedSentences, setCompletedSentences] = useState<number[]>([]);
  const [transcriptVisible, setTranscriptVisible] = useState(true);
  const [activeSpeech, setActiveSpeech] = useState<number | null>(null);
  const [syncedTimes, setSyncedTimes] = useState<Record<number, number>>({});
  const [videoError, setVideoError] = useState(false);
  const [selectedSpeaker, setSelectedSpeaker] = useState("all");
  const [speakerNameOverrides, setSpeakerNameOverrides] = useState<Record<string, string>>({});
  const [lineSpeakerOverrides, setLineSpeakerOverrides] = useState<Record<number, string>>({});
  const transcriptLineRefs = useRef<(HTMLDivElement | null)[]>([]);

  // YouTube player setup
  useEffect(() => {
    if (!clip?.youtubeId || !playerContainerRef.current) return;

    let timer: number | undefined;
    let player: YTPlayer | null = null;
    let isMounted = true;

    const createPlayer = () => {
      if (!window.YT || !playerContainerRef.current || !isMounted) return;

      player = new window.YT.Player("speakbridge-youtube-player", {
        videoId: clip.youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 1,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
        },
        events: {
          onReady: (event) => {
            if (!isMounted) return;
            playerRef.current = event.target;
            setPlayerReady(true);

            timer = window.setInterval(() => {
              if (!player || !isMounted) return;
              setCurrentTime(player.getCurrentTime());
            }, 100);
          },
          onStateChange: (event) => {
            if (!isMounted) return;
            setIsPlaying(event.data === 1);
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );

      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.body.appendChild(script);
      }

      const previousCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previousCallback?.();
        createPlayer();
      };
    }

    return () => {
      isMounted = false;
      if (timer) window.clearInterval(timer);
      player?.destroy();
      playerRef.current = null;
      setPlayerReady(false);
      setIsPlaying(false);
    };
  }, [clip?.youtubeId]);

  // Keep Listen/Repeat character-aware for YouTube movie clips too.
  useEffect(() => {
    if (!clip?.youtubeId || !playerRef.current) return;
    const activeIndex = listenSequenceRef.current;
    if (activeIndex === null) return;

    const syncedStart = syncedTimes[activeIndex];
    const activeLine = clip.transcript[activeIndex];
    if (syncedStart === undefined || !activeLine) return;

    const expectedEnd = syncedStart + (activeLine.end - activeLine.start);
    if (currentTime < expectedEnd - 0.12) return;

    if (repeatOnlyRef.current) {
      listenSequenceRef.current = null;
      repeatOnlyRef.current = false;
      playerRef.current.pauseVideo();
      return;
    }

    const nextIndex = clip.category === "Movies"
      ? findNextSelectedSpeakerLine(activeIndex + 1)
      : activeIndex + 1;
    if (nextIndex >= 0 && nextIndex < clip.transcript.length && syncedTimes[nextIndex] !== undefined) {
      listenSequenceRef.current = nextIndex;
      playerRef.current.seekTo(syncedTimes[nextIndex], true);
      playerRef.current.playVideo();
    } else {
      listenSequenceRef.current = null;
      playerRef.current.pauseVideo();
    }
  }, [currentTime, syncedTimes, selectedSpeaker, clip?.youtubeId]);

  // Detect the active transcript line
  const activeSentence = clip?.youtubeId
    ? clip.transcript.reduce<number | null>((active, line, index) => {
        const start = syncedTimes[index];
        if (start === undefined) return active;

        return currentTime >= start &&
          (active === null || start > syncedTimes[active])
          ? index
          : active;
      }, null)
    : clip?.transcript.findIndex(
        (line) => currentTime >= line.start && currentTime < line.end
      );

  // Keep the currently active transcript sentence visible while the video plays.
  useEffect(() => {
    if (activeSentence === null || activeSentence === undefined) return;
    transcriptLineRefs.current[activeSentence]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, [activeSentence]);

  const toggleCompleted = (index: number) => {
    setCompletedSentences((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  const stopVideo = () => {
    listenSequenceRef.current = null;
    repeatOnlyRef.current = false;
    playerRef.current?.pauseVideo();

    if (localVideoRef.current) {
      localVideoRef.current.pause();
    }

    setIsPlaying(false);
  };

  const playVideo = () => {
    if (clip?.localVideo) {
      localVideoRef.current?.play().catch(() => {
        setVideoError(true);
      });
      return;
    }

    if (playerReady) {
      playerRef.current?.playVideo();
    }
  };

  const pauseVideo = () => {
    stopVideo();
  };

  const restartVideo = () => {
    setCurrentTime(0);

    if (clip?.localVideo && localVideoRef.current) {
      localVideoRef.current.currentTime = 0;
      localVideoRef.current.play().catch(() => {});
    } else if (playerRef.current) {
      playerRef.current.seekTo(0, true);
      playerRef.current.playVideo();
    }
  };

  const seekToSentence = (index: number) => {
    if (!clip) return;

    const line = clip.transcript[index];
    const time = clip.youtubeId ? syncedTimes[index] : line.start;

    if (time === undefined) {
      alert("This line has not been synced to the video yet.");
      return;
    }

    setCurrentTime(time);

    if (clip.localVideo && localVideoRef.current) {
      localVideoRef.current.currentTime = time;
      localVideoRef.current.play().catch(() => {});
    } else if (playerRef.current) {
      playerRef.current.seekTo(time, true);
      playerRef.current.playVideo();
    }
  };

  const syncLine = (index: number) => {
    if (!playerRef.current) {
      alert("The YouTube player is not ready yet.");
      return;
    }

    const time = playerRef.current.getCurrentTime();

    setSyncedTimes((previous) => ({
      ...previous,
      [index]: time,
    }));

    setCurrentTime(time);
  };

  const listenFrom = (index: number) => {
    if (!clip) return;
    const requestedIndex = index;
    const startIndex = clip.category === "Movies"
      ? findNextSelectedSpeakerLine(requestedIndex)
      : requestedIndex;
    if (startIndex < 0) return;
    const line = clip.transcript[startIndex];

    // For uploaded/local videos, play the speaker's real audio, not text-to-speech.
    if (clip.localVideo && localVideoRef.current) {
      stopVideo();
      const video = localVideoRef.current;
      listenSequenceRef.current = startIndex;
      repeatOnlyRef.current = false;
      video.currentTime = line.start;
      setCurrentTime(line.start);
      video.play().catch(() => {
        listenSequenceRef.current = null;
        setVideoError(true);
      });
      return;
    }

    // YouTube clips use the actual video audio. Their lines must be synced first.
    if (clip.youtubeId && playerRef.current) {
      const startTime = syncedTimes[startIndex];
      if (startTime === undefined) {
        alert("Please click Sync Line while this sentence is playing, then try Listen again.");
        return;
      }
      stopVideo();
      listenSequenceRef.current = startIndex;
      playerRef.current.seekTo(startTime, true);
      playerRef.current.playVideo();
      return;
    }

    // Text-only practice clips retain the browser voice fallback.
    if (!("speechSynthesis" in window)) return;
    stopVideo();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(line.text);
    utterance.lang = clip.accent === "British" ? "en-GB" : "en-US";
    utterance.rate = 0.85;
    utterance.onstart = () => setActiveSpeech(index);
    utterance.onend = () => setActiveSpeech(null);
    utterance.onerror = () => setActiveSpeech(null);
    window.speechSynthesis.speak(utterance);
  };

  const repeatLine = (index: number) => {
    if (!clip) return;
    stopVideo();
    const line = clip.transcript[index];
    if (clip.localVideo && localVideoRef.current) {
      const video = localVideoRef.current;
      listenSequenceRef.current = index;
      repeatOnlyRef.current = true;
      video.currentTime = line.start;
      setCurrentTime(line.start);
      video.play().catch(() => {
        listenSequenceRef.current = null;
        setVideoError(true);
      });
      return;
    }
    if (clip.youtubeId && playerRef.current) {
      const startTime = syncedTimes[index];
      if (startTime === undefined) {
        alert("Please sync this line before repeating it.");
        return;
      }
      listenSequenceRef.current = index;
      repeatOnlyRef.current = true;
      playerRef.current.seekTo(startTime, true);
      playerRef.current.playVideo();
      return;
    }
    listenFrom(index);
  };

  const resetPractice = () => {
    stopVideo();
    window.speechSynthesis?.cancel();
    setActiveSpeech(null);
    setCompletedSentences([]);
    setSelectedSpeaker("all");
    setLineSpeakerOverrides({});
    setCurrentTime(0);
    setSyncedTimes({});

    if (localVideoRef.current) {
      localVideoRef.current.currentTime = 0;
    }

    playerRef.current?.seekTo(0, true);
  };

  const handleLocalTimeUpdate = () => {
    const video = localVideoRef.current;
    if (!video) return;

    const time = video.currentTime;
    setCurrentTime(time);
    const activeIndex = listenSequenceRef.current;
    if (activeIndex === null || !clip) return;

    const activeLine = clip.transcript[activeIndex];
    if (!activeLine || time < activeLine.end - 0.08) return;

    if (repeatOnlyRef.current) {
      listenSequenceRef.current = null;
      repeatOnlyRef.current = false;
      video.pause();
      return;
    }

    const nextIndex = clip.category === "Movies"
      ? findNextSelectedSpeakerLine(activeIndex + 1)
      : activeIndex + 1;
    if (nextIndex >= 0 && nextIndex < clip.transcript.length) {
      const nextLine = clip.transcript[nextIndex];
      listenSequenceRef.current = nextIndex;
      video.currentTime = nextLine.start;
      setCurrentTime(nextLine.start);
      // Keep the same video playing so the next speaker line follows automatically.
    } else {
      listenSequenceRef.current = null;
      video.pause();
    }
  };

  const handleLocalMetadata = () => {
    const video = localVideoRef.current;
    if (!video) return;

    setVideoDuration(video.duration || 0);
    setPlayerReady(true);
    setVideoError(false);
  };

  const handleLocalPlay = () => setIsPlaying(true);
  const handleLocalPause = () => setIsPlaying(false);
  const handleLocalEnded = () => {
    listenSequenceRef.current = null;
    setIsPlaying(false);
  };

  const handleLocalError = () => {
    setVideoError(true);
    setPlayerReady(false);
  };

  const handleSeek = (value: number) => {
    setCurrentTime(value);

    if (clip?.localVideo && localVideoRef.current) {
      localVideoRef.current.currentTime = value;
    } else {
      playerRef.current?.seekTo(value, true);
    }
  };

  if (!clip) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFFDFC] px-6 text-center text-[#264E70]">
        <h1 className="text-3xl font-extrabold">Clip not found</h1>
        <p className="mt-3 text-gray-500">
          This shadowing clip does not exist.
        </p>
        <button
          onClick={() => navigate("/shadowing")}
          className="mt-6 rounded-2xl bg-[#264E70] px-6 py-3 font-bold text-white"
        >
          Back to Shadowing Library
        </button>
      </div>
    );
  }

  // For movie clips, each transcript line can identify its speaker. If a line has
  // no explicit speaker, it falls back to the clip's main speaker label.
  const getSpeakerKey = (line: TranscriptLine, index?: number) =>
    (index !== undefined ? lineSpeakerOverrides[index] : undefined) ||
    line.speaker?.trim() || clip.speaker || "Character 1";
  const detectedSpeakerKeys = Array.from(
    new Set(clip.transcript.map((line, index) => getSpeakerKey(line, index)))
  );
  // Every movie starts with at least two assignable character choices when
  // the transcript has not yet been labelled by speaker.
  const speakerKeys = clip.category === "Movies"
    ? detectedSpeakerKeys.length === 0
      ? ["Character 1", "Character 2"]
      : detectedSpeakerKeys.length === 1
        ? [...detectedSpeakerKeys, "Character 2"]
        : detectedSpeakerKeys
    : detectedSpeakerKeys;
  const getSpeakerLabel = (speakerKey: string) =>
    speakerNameOverrides[speakerKey]?.trim() || speakerKey;
  const findNextSelectedSpeakerLine = (fromIndex: number) => {
    if (selectedSpeaker === "all") return fromIndex < clip.transcript.length ? fromIndex : -1;
    return clip.transcript.findIndex(
      (line, index) => index >= fromIndex && getSpeakerKey(line, index) === selectedSpeaker
    );
  };

  const totalDuration = clip.localVideo ? videoDuration : clip.duration;
  const progress =
    totalDuration > 0 ? Math.min((currentTime / totalDuration) * 100, 100) : 0;
  const allCompleted =
    clip.transcript.length > 0 &&
    completedSentences.length === clip.transcript.length;

  return (
    <div className="min-h-screen bg-[#FFFDFC] text-[#264E70]">
      <header className="sticky top-0 z-40 border-b border-[#BBD4CE]/70 bg-[#FFFDFC]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <button
            onClick={() => {
              stopVideo();
              window.speechSynthesis?.cancel();
              navigate("/shadowing");
            }}
            className="flex items-center gap-2 font-bold hover:text-[#679186]"
          >
            <ArrowLeft size={20} />
            Back to Clips
          </button>

          <div className="flex items-center gap-2">
            <Headphones size={20} />
            <span className="font-extrabold">SpeakBridge</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8 md:py-12">
        <div className="mb-6">
          <span className="font-bold uppercase tracking-widest text-[#679186]">
            Shadowing Room
          </span>
          <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">
            {clip.title}
          </h1>
          <p className="mt-3 text-[#64748b]">
            Speaker: {clip.speaker} · {clip.accent} accent · {clip.level}
          </p>
        </div>

        {/* Video player */}
        <section className="overflow-hidden rounded-3xl border-2 border-[#264E70] bg-[#264E70] shadow-lg">
          {clip.localVideo ? (
            <video
              ref={localVideoRef}
              src={clip.localVideo}
              controls
              playsInline
              preload="metadata"
              className="aspect-video w-full bg-black"
              onLoadedMetadata={handleLocalMetadata}
              onTimeUpdate={handleLocalTimeUpdate}
              onPlay={handleLocalPlay}
              onPause={handleLocalPause}
              onEnded={handleLocalEnded}
              onError={handleLocalError}
            />
          ) : clip.youtubeId ? (
            <div
              id="speakbridge-youtube-player"
              ref={playerContainerRef}
              className="aspect-video w-full"
            />
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center px-6 text-center text-white">
              <Video size={48} className="text-[#F9B4AB]" />
              <h2 className="mt-4 text-xl font-extrabold md:text-2xl">
                Video coming soon
              </h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-[#D6E5E1]">
                A video will be added to this clip soon. You can still practise
                by listening to the sentences below.
              </p>
            </div>
          )}
        </section>

        {/* Permanent movie character selector. Add speaker: "Name" to each
            transcript line to enable multiple characters for any movie clip. */}
        {clip.category === "Movies" && clip.transcript.length > 0 && (
          <section className="mt-5 rounded-3xl border-2 border-[#264E70] bg-white p-5 md:p-6">
            <div className="mb-4">
              <h2 className="text-xl font-extrabold">Choose who you want to practise</h2>
              <p className="mt-1 text-sm text-[#64748b]">
                Select one character to practise only their lines, or choose Everyone for the full conversation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSelectedSpeaker("all")}
                className={`rounded-2xl border-2 px-5 py-3 font-extrabold transition ${
                  selectedSpeaker === "all"
                    ? "border-[#264E70] bg-[#264E70] text-white"
                    : "border-[#BBD4CE] bg-white text-[#264E70] hover:bg-[#BBD4CE]/30"
                }`}
              >
                Everyone
              </button>
              {speakerKeys.map((speakerKey, speakerIndex) => (
                <button
                  type="button"
                  key={speakerKey}
                  onClick={() => setSelectedSpeaker(speakerKey)}
                  className={`rounded-2xl border-2 px-5 py-3 font-extrabold transition ${
                    selectedSpeaker === speakerKey
                      ? speakerIndex % 2 === 0
                        ? "border-[#264E70] bg-[#264E70] text-white"
                        : "border-[#F9B4AB] bg-[#F9B4AB] text-[#264E70]"
                      : "border-[#BBD4CE] bg-white text-[#264E70] hover:bg-[#BBD4CE]/30"
                  }`}
                >
                  {getSpeakerLabel(speakerKey)}
                </button>
              ))}
            </div>
            {speakerKeys.length > 0 && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {speakerKeys.map((speakerKey, speakerIndex) => (
                  <label key={`rename-${speakerKey}`} className="block text-sm font-semibold text-[#526878]">
                    Rename {getSpeakerLabel(speakerKey)} (optional)
                    <input
                      value={speakerNameOverrides[speakerKey] ?? speakerKey}
                      onChange={(event) =>
                        setSpeakerNameOverrides((previous) => ({
                          ...previous,
                          [speakerKey]: event.target.value,
                        }))
                      }
                      placeholder={`Character ${speakerIndex + 1}`}
                      className="mt-1 w-full rounded-xl border-2 border-[#BBD4CE] bg-[#FFFDFC] px-3 py-2 text-[#264E70] outline-none focus:border-[#264E70]"
                    />
                  </label>
                ))}
              </div>
            )}
            <p className="mt-3 text-xs text-[#64748b]">
              For a new multi-character movie, assign a speaker name to each transcript line in the clip data. If names are unknown, use Character 1, Character 2, and so on.
            </p>
          </section>
        )}

        {/* Video error message */}
        {clip.localVideo && videoError && (
          <div className="mt-4 rounded-2xl border-2 border-[#F9B4AB] bg-[#FDEBD3] p-4">
            <h3 className="font-extrabold">Video couldn't be loaded</h3>
            <p className="mt-2 text-sm leading-6">
              Please check that the video file exists inside your public/videos
              folder and that its name is correct:
            </p>
            <p className="mt-2 break-all font-bold">{clip.localVideo}</p>
          </div>
        )}

        {/* Video controls and progress */}
        {(clip.localVideo || clip.youtubeId) && (
          <div className="mt-4 rounded-2xl border-2 border-[#BBD4CE] bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-bold">
                <Clock size={16} />
                <span>{formatTime(currentTime)}</span>
                <span className="text-[#679186]">/</span>
                <span>{formatTime(totalDuration)}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={playVideo}
                  disabled={!playerReady}
                  className="flex items-center gap-2 rounded-xl bg-[#264E70] px-4 py-2 font-bold text-white disabled:opacity-50"
                >
                  <Play size={16} fill="currentColor" />
                  Play
                </button>

                <button
                  onClick={pauseVideo}
                  disabled={!playerReady}
                  className="flex items-center gap-2 rounded-xl border-2 border-[#264E70] px-4 py-2 font-bold disabled:opacity-50"
                >
                  <Pause size={16} />
                  Pause
                </button>

                <button
                  onClick={restartVideo}
                  disabled={!playerReady}
                  className="flex items-center gap-2 rounded-xl border-2 border-[#264E70] px-4 py-2 font-bold disabled:opacity-50"
                >
                  <RotateCcw size={16} />
                  Restart
                </button>
              </div>
            </div>

            {/* Seek bar */}
            {totalDuration > 0 && (
              <div className="mt-4">
                <input
                  type="range"
                  min={0}
                  max={totalDuration}
                  step={0.1}
                  value={Math.min(currentTime, totalDuration)}
                  onChange={(e) => handleSeek(Number(e.target.value))}
                  className="w-full cursor-pointer accent-[#679186]"
                />
              </div>
            )}

            <div className="mt-3 h-3 overflow-hidden rounded-full bg-[#BBD4CE]/40">
              <div
                className="h-full rounded-full bg-[#679186] transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-3 text-xs text-[#64748b]">
              {clip.localVideo
                ? playerReady
                  ? "Local video loaded · Full video playback enabled"
                  : "Loading video..."
                : playerReady
                ? "YouTube player ready"
                : "Loading video player..."}
            </p>
          </div>
        )}

        {/* TED-specific note */}
        {clip.category === "TED Talks" && (
          <div className="mt-7 rounded-2xl border-2 border-[#264E70] bg-[#FDEBD3] p-5 md:p-6">
            <h2 className="font-extrabold">TED Talk Shadowing</h2>
            <p className="mt-2 text-sm leading-7 text-[#526878]">
              Watch the video once to understand the speaker. Then replay short
              sections and repeat them out loud, focusing on tone, pauses,
              emphasis, and confidence.
            </p>
          </div>
        )}

        {/* Voice recording tool */}
        <VoiceRecorder />

        {/* Practice guidance */}
        {clip.category !== "TED Talks" && (
          <div className="mt-7 rounded-2xl bg-[#FDEBD3] p-5 md:p-6">
            <h2 className="font-extrabold">How to practise</h2>
            <p className="mt-2 text-sm leading-7 text-[#526878]">
              Choose Listen from here to hear the original speaker. The player will continue
              through the following transcript lines automatically. Use Repeat line
              to hear one line again, or Stop to stop playback. Then repeat aloud.
            </p>
          </div>
        )}

        {/* Transcript heading */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold">
              {clip.category === "TED Talks"
                ? "Shadowing Practice"
                : "Follow the dialogue"}
            </h2>
            <p className="mt-2 text-sm text-[#64748b]">
              {completedSentences.length} of {clip.transcript.length} lines practised
            </p>
          </div>

          {clip.transcript.length > 0 && (
            <button
              onClick={() => setTranscriptVisible((previous) => !previous)}
              className="rounded-xl border border-[#BBD4CE] bg-white px-4 py-2 font-semibold hover:bg-[#BBD4CE]/30"
            >
              {transcriptVisible ? "Hide Transcript" : "Show Transcript"}
            </button>
          )}
        </div>

        {/* Practice progress */}
        {clip.transcript.length > 0 && (
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#BBD4CE]/40">
            <div
              className="h-full rounded-full bg-[#679186] transition-all duration-300"
              style={{
                width: `${(completedSentences.length / clip.transcript.length) * 100}%`,
              }}
            />
          </div>
        )}

        {/* TED captions placeholder */}
        {clip.category === "TED Talks" && clip.transcript.length === 0 && (
          <div className="mt-6 rounded-3xl border-2 border-dashed border-[#264E70] bg-white p-6 text-center">
            <Volume2 size={36} className="mx-auto text-[#679186]" />
            <h3 className="mt-3 text-xl font-extrabold">
              Automatic captions are the next step
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#64748b]">
              Your TED video is ready to play. We still need to generate its
              transcript and sentence timings before the captions can follow the
              speaker automatically.
            </p>
          </div>
        )}

        {/* Transcript list */}
        {transcriptVisible && clip.transcript.length > 0 && (
          <div className="mt-6 space-y-4">
            {clip.transcript.map((line, index) => {
              const isCompleted = completedSentences.includes(index);
              const isVideoActive = activeSentence === index;
              const isSpeechActive = activeSpeech === index;
              const isSynced = syncedTimes[index] !== undefined;

              return (
                <div
                  key={index}
                  ref={(element) => { transcriptLineRefs.current[index] = element; }}
                  className={`flex items-start gap-3 rounded-2xl border-2 p-4 transition md:gap-5 md:p-6 ${
                    isCompleted
                      ? "border-[#679186] bg-[#BBD4CE]/30"
                      : isVideoActive
                      ? "border-[#F9B4AB] bg-[#F9B4AB]/30 shadow-[4px_4px_0px_#F9B4AB]"
                      : isSpeechActive
                      ? "border-[#F9B4AB] bg-[#F9B4AB]/20"
                      : "border-[#BBD4CE]/50 bg-white"
                  }`}
                >
                  <button
                    onClick={() => seekToSentence(index)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#264E70] text-sm font-extrabold text-white hover:bg-[#679186]"
                    title="Jump to this line"
                  >
                    {index + 1}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {clip.category === "Movies" && (
                        <span className="rounded-full bg-[#BBD4CE] px-3 py-1 text-xs font-extrabold text-[#264E70]">
                          {getSpeakerLabel(getSpeakerKey(line, index))}
                        </span>
                      )}
                      <p className="text-base font-medium leading-7 md:text-lg md:leading-8">
                        {line.text}
                      </p>

                      {isVideoActive && (
                        <span className="rounded-full bg-[#F9B4AB] px-2 py-1 text-xs font-extrabold">
                          NOW PLAYING
                        </span>
                      )}
                    </div>

                    {clip.category === "Movies" && (
                      <label className="mt-3 inline-flex flex-wrap items-center gap-2 text-xs font-bold text-[#526878]">
                        Speaker for this line
                        <select
                          value={getSpeakerKey(line, index)}
                          onChange={(event) =>
                            setLineSpeakerOverrides((previous) => ({
                              ...previous,
                              [index]: event.target.value,
                            }))
                          }
                          className="rounded-lg border-2 border-[#BBD4CE] bg-white px-3 py-2 text-sm text-[#264E70]"
                        >
                          {speakerKeys.map((speakerKey) => (
                            <option key={speakerKey} value={speakerKey}>
                              {getSpeakerLabel(speakerKey)}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}

                    {clip.youtubeId && (
                      <div className="mt-2 text-xs font-bold text-[#679186]">
                        {isSynced
                          ? `Synced at ${formatTime(syncedTimes[index])}`
                          : "Not synced yet"}
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap gap-3">
                      {clip.youtubeId && (
                        <button
                          onClick={() => syncLine(index)}
                          disabled={!playerReady}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#F9B4AB] px-4 py-2 text-sm font-bold disabled:opacity-50"
                        >
                          <Target size={16} />
                          Sync Line
                        </button>
                      )}

                      <button
                        onClick={() => listenFrom(index)}
                        disabled={Boolean(clip.localVideo) && !playerReady}
                        className="inline-flex items-center gap-2 rounded-2xl bg-[#264E70] px-5 py-3 text-base font-semibold text-white hover:bg-[#679186] disabled:opacity-50"
                      >
                        <Volume2 size={16} />
                        Listen from here
                      </button>

                      <button
                        onClick={() => repeatLine(index)}
                        disabled={Boolean(clip.localVideo) && !playerReady}
                        className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#264E70] bg-white px-5 py-3 text-base font-semibold hover:bg-[#BBD4CE]/30 disabled:opacity-50"
                      >
                        <RotateCcw size={16} />
                        Repeat line
                      </button>

                      <button
                        onClick={stopVideo}
                        className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#F9B4AB] bg-[#F9B4AB]/40 px-5 py-3 text-base font-semibold hover:bg-[#F9B4AB]/60"
                      >
                        <Pause size={16} />
                        Stop
                      </button>

                      <button
                        onClick={() => toggleCompleted(index)}
                        className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-base font-semibold transition ${
                          isCompleted
                            ? "bg-[#679186] text-white"
                            : "border-2 border-[#BBD4CE] bg-white text-[#264E70] hover:bg-[#BBD4CE]/30"
                        }`}
                      >
                        <CheckCircle2 size={16} />
                        {isCompleted ? "Completed" : "Mark Practised"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Completion */}
        {allCompleted && (
          <div className="mt-8 rounded-3xl bg-[#BBD4CE]/40 p-7 text-center">
            <CheckCircle2 size={40} className="mx-auto text-[#679186}" />
            <h3 className="mt-3 text-2xl font-extrabold">
              Great job! You completed this practice.
            </h3>
            <p className="mt-2 text-[#526878]">
              Keep practising to build a more natural speaking rhythm.
            </p>
          </div>
        )}

        {/* Bottom actions */}
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={resetPractice}
            className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#264E70] px-5 py-3 font-bold hover:bg-[#FDEBD3]"
          >
            <RotateCcw size={18} />
            Reset Practice
          </button>

          <button
            onClick={() => {
              stopVideo();
              window.speechSynthesis?.cancel();
              navigate("/shadowing");
            }}
            className="rounded-2xl bg-[#264E70] px-5 py-3 font-bold text-white hover:bg-[#679186]"
          >
            Choose Another Clip
          </button>
        </div>
      </main>

      <footer className="mt-12 bg-[#264E70] px-5 py-8 text-center text-sm text-[#D6E5E1]">
        SpeakBridge · Find your voice. Build confidence.
      </footer>
    </div>
  );
}
