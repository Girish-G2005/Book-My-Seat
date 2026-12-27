
import { Link } from "react-router-dom";
import { SeatLogo } from "./SeatLogo";

export const Footer = () => (
  <footer
    data-testid="footer"
    className="bg-white border-t border-slate-200"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8">

        {/* Brand section */}
        <div className="max-w-xs">
          <Link to="/" className="flex items-center gap-2.5 w-fit">
            <SeatLogo size={30} />
            <span className="font-sans font-extrabold text-base text-[#101828] tracking-tight">
              BookMySeat
            </span>
          </Link>

          <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
            A simple and seamless way to find, book, and manage your seat.
          </p>
        </div>

        {/* Navigation links */}
        <nav aria-label="Footer" className="flex flex-col gap-2.5">
          <Link
            to="/login"
            data-testid="footer-link-signin"
            className="text-sm font-medium text-[#64748B] hover:text-[#101828] transition-colors w-fit"
          >
            Sign In
          </Link>

          <Link
            to="/signup"
            data-testid="footer-link-create-account"
            className="text-sm font-medium text-[#64748B] hover:text-[#101828] transition-colors w-fit"
          >
            Create Account
          </Link>
        </nav>
      </div>

      {/* Copyright */}
      <div className="mt-10 pt-6 border-t border-slate-100">
        <p className="text-xs text-[#94A3B8]">
          © 2026 BookMySeat. All rights reserved by Girish G.
        </p>
      </div>
    </div>
  </footer>
);
