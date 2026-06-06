import { Link } from "react-router-dom";
import { navLinks, site } from "../assets/siteData";

function Footer() {
  return (
    <footer className="section pb-8">
      <div className="container-shell">
        <div className="surface-strong rounded-[2rem] p-6 md:p-8">
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.8fr_0.8fr]">
            <div>
              <div className="font-serif text-3xl">{site.fullName}</div>
              <p className="text-muted mt-4 max-w-md leading-8">
                Communication coaching for learners who want to sound stronger, think faster, and present themselves with confidence.
              </p>
            </div>
            <div>
              <div className="text-sm uppercase tracking-[0.24em] text-[var(--accent-soft)]">Explore</div>
              <div className="mt-4 flex flex-col gap-3">
                {navLinks.map((item) => (
                  <Link key={item.to} to={item.to} className="text-[var(--muted)] transition hover:text-white">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <div className="text-sm uppercase tracking-[0.24em] text-[var(--accent-soft)]">Legal</div>
              <div className="mt-4 flex flex-col gap-3">
                <Link to="/privacy-policy" className="text-[var(--muted)] transition hover:text-white">Privacy Policy</Link>
                <Link to="/terms" className="text-[var(--muted)] transition hover:text-white">Terms & Conditions</Link>
                <Link to="/disclaimer" className="text-[var(--muted)] transition hover:text-white">Disclaimer</Link>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-white/8 pt-5 text-sm text-[var(--muted)]">
            {site.address} | {site.phone} | {site.email}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
