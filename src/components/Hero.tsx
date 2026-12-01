
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mic,
  Sparkles,
  MessageCircle,
  AudioLines,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative grid min-h-[650px] items-center gap-14 overflow-hidden py-20 lg:grid-cols-2 lg:py-24"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#BBD4CE]/30 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-[#F9B4AB]/20 blur-3xl" />

      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#BBD4CE] bg-[#BBD4CE]/30 px-5 py-2.5 text-sm font-bold text-[#679186]">
          <Sparkles size={16} />
          Your journey to confident communication
        </div>

        <h1 className="mt-8 text-5xl font-extrabold leading-[1.12] tracking-tight text-[#264E70] md:text-6xl xl:text-7xl">
          Find Your Voice.
          <span className="mt-2 block text-[#679186]">
            Build Confidence.
          </span>
        </h1>

        <p className="mt-7 max-w-xl text-base leading-8 text-[#264E70]/70 md:text-lg">
          Great communication begins with confidence. Practise speaking,
          express your ideas, prepare for interviews and discover the power
          of your voice with SpeakBridge.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#practice"
            className="group inline-flex items-center gap-3 rounded-full bg-[#264E70] px-7 py-4 font-bold text-white shadow-lg shadow-[#264E70]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#679186]"
          >
            Start Practising
            <ArrowRight
              size={19}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>

          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border border-[#BBD4CE] bg-white px-7 py-4 font-bold text-[#264E70] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FDEBD3]"
          >
            Discover More
          </a>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FDEBD3]">
              <Mic size={17} />
            </div>
            <span className="text-sm font-semibold text-[#264E70]/75">
              Speak confidently
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#BBD4CE]">
              <MessageCircle size={17} />
            </div>
            <span className="text-sm font-semibold text-[#264E70]/75">
              Connect naturally
            </span>
          </div>
        </div>
      </motion.div>

      {/* Right Illustration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative mx-auto flex w-full max-w-[520px] items-center justify-center"
      >
        <div className="absolute h-[360px] w-[360px] rounded-full bg-[#BBD4CE]/50 blur-sm md:h-[440px] md:w-[440px]" />

        <div className="relative flex h-[390px] w-full max-w-[460px] items-center justify-center rounded-[45px] border border-white bg-gradient-to-br from-[#FDEBD3] via-[#FFFDFC] to-[#BBD4CE]/60 shadow-[0_25px_70px_rgba(38,78,112,0.12)] md:h-[460px]">
          {/* Decorative Circle */}
          <div className="absolute h-64 w-64 rounded-full border border-[#679186]/20 md:h-80 md:w-80" />
          <div className="absolute h-48 w-48 rounded-full border border-[#679186]/20 md:h-64 md:w-64" />

          {/* Main Microphone Card */}
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 flex h-48 w-48 flex-col items-center justify-center rounded-[40px] border border-white bg-white/90 shadow-[0_20px_50px_rgba(38,78,112,0.15)] md:h-56 md:w-56"
          >
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#264E70] text-white shadow-xl shadow-[#264E70]/20 md:h-32 md:w-32">
              <Mic size={62} strokeWidth={1.5} />
            </div>

            <p className="mt-5 text-lg font-extrabold text-[#264E70]">
              Your Voice
            </p>
            <p className="mt-1 text-xs font-semibold text-[#679186]">
              Your Confidence
            </p>
          </motion.div>

          {/* Floating Speech Card */}
          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-3 top-10 flex items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-lg md:-left-5 md:top-16"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F9B4AB]/50">
              <MessageCircle size={23} />
            </div>
            <div>
              <p className="text-sm font-extrabold">Speak Freely</p>
              <p className="text-xs text-[#679186]">Express your ideas</p>
            </div>
          </motion.div>

          {/* Floating Audio Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-2 top-32 flex items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-lg md:-right-5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#BBD4CE]">
              <AudioLines size={23} />
            </div>
            <div>
              <p className="text-sm font-extrabold">Clear Speech</p>
              <p className="text-xs text-[#679186]">Build your skills</p>
            </div>
          </motion.div>

          {/* Bottom Floating Card */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-9 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl border border-white bg-white px-5 py-3 shadow-lg"
          >
            <Sparkles size={20} className="text-[#679186]" />
            <p className="text-sm font-bold text-[#264E70]">
              Confidence starts here!
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
