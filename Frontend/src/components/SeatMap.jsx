
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Armchair, Check, CheckCircle2, Lock } from "lucide-react";

const SEATS = [
  { id: 1, status: "available", style: { top: 0, left: "25%" } },
  { id: 2, status: "booked", style: { top: 0, right: "25%" } },
  { id: 3, status: "available", style: { bottom: 0, left: "25%" } },
  { id: 4, status: "available", style: { bottom: 0, right: "25%" } },
  { id: 5, status: "booked", style: { top: "50%", left: 0, transform: "translateY(-50%)" } },
  { id: 6, status: "available", style: { top: "50%", right: 0, transform: "translateY(-50%)" } },
];

const DEMO_SEATS = [1, 4, 6, 3];

const Seat = ({ seat, selected, reduce }) => {
  const isBooked = seat.status === "booked";
  const isSelected = selected === seat.id;

  const Icon = isBooked ? Lock : isSelected ? Check : Armchair;

  return (
    // Outer element controls position only.
    <div
      className="absolute z-10 w-11 h-11 sm:w-12 sm:h-12"
      style={seat.style}
    >
      {/* Inner element controls animation only. */}
      <motion.div
        animate={{
          scale: isSelected ? 1.08 : 1,
          backgroundColor: isSelected
            ? "#F97316"
            : isBooked
              ? "#F1F5F9"
              : "#EFF6FF",
          borderColor: isSelected
            ? "#EA580C"
            : isBooked
              ? "#CBD5E1"
              : "#93C5FD",
          color: isSelected
            ? "#FFFFFF"
            : isBooked
              ? "#94A3B8"
              : "#2563EB",
        }}
        transition={{ duration: reduce ? 0 : 0.3 }}
        className="w-full h-full rounded-lg border
          flex items-center justify-center"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isSelected ? "selected" : isBooked ? "booked" : "available"}
            initial={reduce ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
          >
            <Icon className="w-5 h-5" strokeWidth={2.2} />
          </motion.span>
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export const SeatMap = () => {
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(null);

  const reduce = useReducedMotion();
  const timers = useRef([]);

  useEffect(() => {
    if (reduce) return undefined;

    let cancelled = false;
    let step = 0;

    const runDemo = () => {
      if (cancelled) return;

      const seat = DEMO_SEATS[step % DEMO_SEATS.length];

      timers.current.push(
        setTimeout(() => {
          if (!cancelled) setSelected(seat);
        }, 1400)
      );

      timers.current.push(
        setTimeout(() => {
          if (!cancelled) setConfirmed(seat);
        }, 2600)
      );

      timers.current.push(
        setTimeout(() => {
          if (cancelled) return;

          setSelected(null);
          setConfirmed(null);
          step++;
          runDemo();
        }, 6000)
      );
    };

    runDemo();

    return () => {
      cancelled = true;
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [reduce]);

  return (
    <div className="relative w-full max-w-lg mx-auto">

      <div className="rounded-2xl border border-slate-200 bg-white
        shadow-[0_24px_60px_-24px_rgba(16,24,40,0.25)] p-6 sm:p-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-sm font-bold text-[#101828]">
              Seating Preview
            </p>
            <p className="text-xs text-[#94A3B8] mt-1">
              Table 01 · 6 Seats
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs
            font-semibold text-[#059669] bg-[#ECFDF5] px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Demo
          </span>
        </div>

        {/* Seating layout */}
        <div className="relative h-64 sm:h-72 max-w-sm mx-auto">

          {/* Table */}
          <div className="absolute top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2
            w-[65%] h-[48%] rounded-2xl
            bg-[#F1F5F9] border-2 border-slate-200
            flex items-center justify-center">

            <div className="text-center">
              <p className="text-sm font-bold text-[#101828]">
                Table 01
              </p>
              <p className="text-xs text-[#94A3B8] mt-1">
                6 Seats
              </p>
            </div>
          </div>

          {/* Six seats */}
          {SEATS.map((seat) => (
            <Seat
              key={seat.id}
              seat={seat}
              selected={selected}
              reduce={reduce}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 pt-5 border-t border-slate-100
          flex items-center justify-between gap-3">

          <p className="text-xs sm:text-sm text-[#64748B]">
            {confirmed !== null
              ? `Seat ${confirmed} booked successfully!`
              : selected !== null
                ? `Seat ${selected} selected...`
                : "Choose your available seat"}
          </p>

          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#93C5FD]" />
              <span className="text-xs text-[#64748B]">Available</span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-slate-300" />
              <span className="text-xs text-[#64748B]">Booked</span>
            </div>
          </div>
        </div>
      </div>

      {/* Booking notification */}
      <AnimatePresence>
        {confirmed !== null && (
          <motion.div
            key="confirmation"
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="absolute -top-5 right-2 sm:-right-4 z-20
              flex items-center gap-3 rounded-xl border border-slate-200
              bg-white shadow-[0_16px_40px_-12px_rgba(16,24,40,0.3)]
              px-4 py-3"
          >
            <span className="flex items-center justify-center
              w-9 h-9 rounded-full bg-[#ECFDF5]">
              <CheckCircle2 className="w-5 h-5 text-[#059669]" />
            </span>

            <div>
              <p className="text-sm font-bold text-[#101828]">
                Seat booked successfully!
              </p>
              <p className="text-xs text-[#64748B]">
                Seat {confirmed} is yours
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
