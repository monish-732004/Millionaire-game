import { motion } from "framer-motion";
import logo from "@/assets/code-millionaire-logo.png";

interface HeroProps {
  onScrollTo: (id: string) => void;
}

export function Hero({ onScrollTo }: HeroProps) {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-4 py-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        {/* Spinning logo */}
        <div className="relative mb-10 h-56 w-56 sm:h-72 sm:w-72 md:h-80 md:w-80">
          <div className="absolute inset-0 rounded-full ring-streak opacity-60 blur-md animate-spin-reverse" />
          <div className="absolute inset-[-12px] rounded-full animate-pulse-glow" />
          <motion.img
            src={logo}
            alt="Code Millionaire emblem"
            width={1024}
            height={1024}
            className="relative h-full w-full select-none rounded-full object-contain drop-shadow-[0_0_40px_oklch(0.82_0.16_85/0.6)]"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            draggable={false}
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-gold"
        >
          Who Wants To Be The Next
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl md:text-8xl"
        >
          <span className="text-gradient-gold text-glow">Code Millionaire</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-8 max-w-2xl text-base text-muted-foreground sm:text-lg"
        >
          Test your programming, AI, cloud, cybersecurity, and computer science
          knowledge and compete for the ultimate title.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => onScrollTo("register")}
            className="group relative overflow-hidden rounded-full bg-[image:var(--gradient-gold)] px-8 py-4 text-base font-bold uppercase tracking-wider text-primary-foreground shadow-[var(--shadow-gold)] transition-transform hover:scale-105 active:scale-95"
          >
            <span className="relative z-10">Register Now</span>
            <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-700 group-hover:translate-x-full" />
          </button>
          <button
            onClick={() => onScrollTo("rules")}
            className="rounded-full glass-gold px-8 py-4 text-base font-bold uppercase tracking-wider text-foreground transition-all hover:bg-[oklch(0.82_0.16_85/0.18)] hover:scale-105 active:scale-95"
          >
            View Rules
          </button>
        </motion.div>
      </div>
    </section>
  );
}
