
import { motion } from "framer-motion";
import { Zap, Armchair, RefreshCw, Sparkles } from "lucide-react";

const FEATURES = [
  {
    title: "Real-Time Seat Availability",
    description:
      "Check how many seats are available before making a booking — always up to date.",
    icon: Zap,
    badge: "Live",
  },
  {
    title: "Simple Seat Booking",
    description:
      "Reserve an available seat through a simple, visual booking process.",
    icon: Armchair,
    badge: "1-Click",
  },
  {
    title: "Easy Cancellation",
    description:
      "Plans change. Cancel your existing booking whenever you need, no friction.",
    icon: RefreshCw,
    badge: "Flexible",
  },
];

export const Features = () => (
  <section
    id="features"
    className="scroll-mt-6 bg-[#F8FAFC] py-20 lg:py-28"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="max-w-2xl"
      >
        <p className="text-xs uppercase tracking-widest font-semibold text-[#2563EB]">
          Features
        </p>

        <h2 className="font-sans mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#101828]">
          Everything you need to manage your seat.
        </h2>

        <p className="mt-4 text-lg text-[#64748B] leading-relaxed">
          Built for speed and clarity — nothing more, nothing less.
        </p>
      </motion.div>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 cursor-default">
        {FEATURES.map((feature, i) => (
          <motion.article
            key={feature.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.5,
              delay: i * 0.1,
              ease: "easeOut",
            }}
            className="rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-16px_rgba(16,24,40,0.2)]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                <feature.icon className="w-5 h-5" strokeWidth={2.2} />
              </span>

              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#F97316]">
                {feature.badge}
              </span>
            </div>

            <h3 className="font-sans mt-5 text-lg font-semibold text-[#101828]">
              {feature.title}
            </h3>

            <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
              {feature.description}
            </p>
          </motion.article>
        ))}

        {/* Jarvis AI feature */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.5,
            delay: 0.3,
            ease: "easeOut",
          }}
          className="rounded-xl cursor-default border border-[#BFDBFE] bg-[#101828] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-12px_rgba(16,24,40,0.5)]"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#2563EB] text-white">
              <Sparkles className="w-5 h-5" strokeWidth={2.2} />
            </span>

            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#93C5FD]">
              Assistant
            </span>
          </div>

          <h3 className="font-sans mt-5 text-lg font-semibold text-white">
            Jarvis, the AI Booking Assistant
          </h3>

          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            An AI-powered chatbot that helps you interact with the booking system.
          </p>

          <div className="mt-4 space-y-2">
            <p className="ml-auto w-fit max-w-[85%] rounded-lg rounded-br-sm bg-[#2563EB] px-3 py-1.5 text-xs text-white">
              Find me a free seat
            </p>

            <p className="w-fit max-w-[85%] rounded-lg rounded-bl-sm bg-white/10 px-3 py-1.5 text-xs text-slate-200">
              Seat 4 in Table 1 is available — shall I book it?
            </p>
          </div>
        </motion.article>
      </div>
    </div>
  </section>
);
