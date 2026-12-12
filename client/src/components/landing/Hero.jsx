import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,

} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];




const Hero = () => (
  <section className="px-3 pb-20 pt-4 sm:px-6 sm:pb-24 sm:pt-6">
    <div className="mx-auto max-w-352">
      {/* ── gradient hero panel ─────────────────────────────────────────── */}
      <div className="brand-gradient animate-gradient-pan relative overflow-hidden rounded-4xl px-6 pb-56 pt-16 text-center shadow-(--shadow-lift) sm:rounded-[2.5rem] sm:pb-64 sm:pt-24">

        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <motion.div
            className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-white/12 blur-3xl"
            animate={{ x: [0, 26, 0], y: [0, 20, 0], scale: [1, 1.12, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-16 -left-20 h-80 w-80 rounded-full bg-white/10 blur-3xl"
            animate={{ x: [0, -22, 0], y: [0, -18, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute left-1/2 top-1/3 h-104 w-104 -translate-x-1/2 rounded-full bg-white/6 blur-3xl"
            animate={{ scale: [1, 1.18, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* faint rounded-top "skyline" silhouettes behind the showcase */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-5 opacity-[0.07]">
            <div className="h-56 w-40 rounded-t-[2.5rem] bg-white" />
            <div className="h-72 w-44 rounded-t-[2.5rem] bg-white" />
            <div className="h-52 w-40 rounded-t-[2.5rem] bg-white" />
          </div>
          <div className="absolute -left-8 top-12 h-36 w-36 rotate-12 rounded-3xl border border-white/10" />
          <div className="absolute right-6 top-24 h-24 w-24 rotate-6 rounded-2xl border border-white/10" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="relative z-10 mx-auto max-w-3xl text-white"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> AI-native project management
          </span>
          <h1 className="mx-auto mt-6 max-w-2xl font-display text-[clamp(36px,5.4vw,62px)] font-medium leading-[1.04] tracking-tight">
            A Smarter Way to Manage Your Project
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-lg">
            MyProject turns a one-line goal into a prioritized backlog and keeps
            your whole team moving in real time — so you plan less and ship
            more.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/register">
              <button className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-black shadow-[var(--shadow-soft)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]">
                Start now — it's free <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
            <Link to="/login">
            </Link>
          </div>
        </motion.div>
      </div>

    </div>
  </section>
);

export default Hero;
