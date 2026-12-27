
import { motion } from "framer-motion";
import {
  UserCheck,
  LayoutGrid,
  CheckCircle2,
} from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Sign In",
    description:
      "Create an account or sign in to access your booking dashboard.",
    icon: UserCheck,
  },
  {
    number: "02",
    title: "Check Availability",
    description:
      "See available seats and choose the one that works for you.",
    icon: LayoutGrid,
  },
  {
    number: "03",
    title: "Confirm Your Booking",
    description:
      "Reserve your seat and manage your booking whenever you need.",
    icon: CheckCircle2,
  },
];

export const HowItWorks = () => (
  <section
    id="how-it-works"
    className="scroll-mt-16 bg-white py-20 lg:py-28"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="max-w-2xl"
      >
        <p className="text-xs uppercase tracking-widest font-semibold text-[#2563EB]">
          How it works
        </p>

        <h2 className="font-sans mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#101828]">
          Your seat, in three simple steps.
        </h2>
      </motion.div>

      {/* Steps */}
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 cursor-default">
        {STEPS.map((step, i) => (
          <motion.article
            key={step.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.5,
              delay: i * 0.12,
              ease: "easeOut",
            }}
            className="group relative rounded-xl border border-slate-200
              bg-[#F8FAFC] p-8 transition-all duration-300
              hover:-translate-y-1 hover:border-[#93C5FD]
              hover:shadow-[0_16px_40px_-16px_rgba(37,99,235,0.25)]"
          >
            {/* Step Number */}
            <span className="font-sans text-sm font-extrabold
              text-[#CBD5E1] group-hover:text-[#93C5FD]
              transition-colors"
            >
              {step.number}
            </span>

            {/* Icon */}
            <div className="mt-5 inline-flex items-center justify-center
              w-12 h-12 rounded-xl bg-white border border-slate-200
              text-[#2563EB] shadow-sm"
            >
              <step.icon className="w-6 h-6" strokeWidth={2} />
            </div>

            {/* Title */}
            <h3 className="font-sans mt-5 text-xl font-semibold text-[#101828]">
              {step.title}
            </h3>

            {/* Description */}
            <p className="mt-2 text-base text-[#64748B] leading-relaxed">
              {step.description}
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
