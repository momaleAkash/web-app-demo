import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiBars3BottomRight, HiXMark } from "react-icons/hi2";
import { navLinks, site } from "../assets/siteData";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <div className="container-shell">
        <div className="nav-premium flex items-center justify-between rounded-[1.6rem] px-4 py-3 md:px-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[rgba(198,164,106,0.22)] bg-[rgba(198,164,106,0.12)] text-lg font-extrabold text-[var(--accent-soft)]">
              IA
            </div>
            <div>
              <div className="font-serif text-2xl leading-none tracking-wide text-[#f4ead8]">{site.name}</div>
              <div className="text-xs uppercase tracking-[0.3em] text-[rgba(244,234,216,0.58)]">English with presence</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-semibold transition ${isActive ? "text-[var(--accent-soft)]" : "text-[rgba(244,234,216,0.68)] hover:text-white"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <a className="cta-button cta-primary" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
              Book Demo
            </a>
          </div>

          <button
            type="button"
            className="rounded-full border border-[rgba(198,164,106,0.16)] p-3 text-[var(--accent-soft)] md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {open ? <HiXMark size={22} /> : <HiBars3BottomRight size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              className="nav-premium mt-3 rounded-[1.5rem] p-4 md:hidden"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `rounded-2xl px-4 py-3 text-sm font-semibold ${isActive ? "bg-[rgba(198,164,106,0.12)] text-[var(--accent-soft)]" : "text-[rgba(244,234,216,0.72)]"}`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <a
                  className="cta-button cta-primary mt-2"
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Book Demo
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}

export default Navbar;
