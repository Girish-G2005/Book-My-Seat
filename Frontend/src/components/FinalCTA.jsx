
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { isAuthed } from "../lib/auth";

export const FinalCTA = () => {
  const navigate = useNavigate();

  return (
    <section
      data-testid="final-cta-section"
      className="bg-white py-16 lg:py-26"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative overflow-hidden rounded-3xl bg-[#101828] px-6 py-16 sm:px-16 sm:py-20 text-center"
        >
          {/* Background dotted pattern */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(rgba(147,197,253,0.25) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
              maskImage:
                "radial-gradient(ellipse at center, black 30%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            }}
          />

          {/* Blue glow */}
          <div
            aria-hidden="true"
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-[280px] rounded-full bg-[#2563EB] opacity-25 blur-[110px]"
          />

          <div className="relative">
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Ready to book your seat?
            </h2>

            <p className="mt-4 text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
              Get started today and experience a simpler way to manage your seating.
            </p>

            <button
              type="button"
              data-testid="final-cta-get-started-button"
              onClick={() =>
                navigate(isAuthed() ? "/dashboard" : "/signup")
              }
              className="mt-8 inline-flex cursor-pointer items-center justify-center gap-2 text-base font-semibold text-[#101828] bg-white hover:bg-slate-100 transition-all duration-200 hover:-translate-y-0.5 px-8 py-3.5 rounded-lg shadow-[0_12px_32px_-8px_rgba(0,0,0,0.4)]"
            >
              Get Started
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
