
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageCircle,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Activities", href: "#practice" },
  { name: "Interview Prep", href: "#interview-prep" },
  { name: "About Us", href: "#about" },
  { name: "How It Works", href: "#how-it-works" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -35, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-[#BBD4CE]/60 bg-[#FFFDFC]/90 shadow-[0_4px_25px_rgba(38,78,112,0.04)] backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3"
        >
          <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#264E70] text-white shadow-lg shadow-[#264E70]/20 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105">
            <MessageCircle size={26} strokeWidth={2.2} />

            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#F9B4AB]">
              <Sparkles size={10} className="text-[#264E70]" />
            </span>
          </div>

          <div>
            <span className="block text-2xl font-extrabold tracking-tight text-[#264E70]">
              Speak<span className="text-[#679186]">Bridge</span>
            </span>
            <span className="block text-[9px] font-bold uppercase tracking-[0.22em] text-[#679186]">
              Find Your Voice
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative whitespace-nowrap py-2 text-sm font-semibold text-[#264E70]/75 transition-colors duration-300 hover:text-[#679186] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[#679186] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href="#practice"
            className="group flex items-center gap-2 whitespace-nowrap rounded-full bg-[#264E70] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#264E70]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#679186]"
          >
            Get Started
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-xl border border-[#BBD4CE] bg-[#BBD4CE]/30 p-3 text-[#264E70] transition-all duration-300 hover:bg-[#BBD4CE]/60 xl:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-[#BBD4CE]/60 bg-[#FFFDFC] xl:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 font-semibold text-[#264E70] transition-colors hover:bg-[#BBD4CE]/40 hover:text-[#679186]"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#practice"
                onClick={() => setMenuOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#264E70] px-6 py-3.5 font-bold text-white transition-colors hover:bg-[#679186]"
              >
                Get Started
                <ArrowUpRight size={18} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
