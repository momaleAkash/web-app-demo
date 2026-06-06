import { motion } from "framer-motion";
import { HiArrowUpRight, HiCheckBadge, HiPlayCircle } from "react-icons/hi2";
import { site } from "../assets/siteData";

function Hero() {
  return (
    <section className="pt-6 md:pt-10">
      <div className="container-wide">
        <div className="hero-frame px-6 py-8 md:px-10 md:py-12">
          <div className="hero-orb left-[-3rem] top-[3rem] h-40 w-40 bg-[rgba(198,164,106,0.18)]" />
          <div className="hero-orb right-[4%] top-[10%] h-52 w-52 bg-[rgba(31,51,58,0.24)]" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="eyebrow">Infinity Academy</span>
              <h1 className="section-title mt-5 max-w-3xl text-[clamp(3.3rem,6vw,5.8rem)] leading-[0.92] text-[var(--text)]">
                Learn. Speak. Succeed.
              </h1>
              <p className="mt-2 max-w-3xl font-serif text-[clamp(1.6rem,2.8vw,2.6rem)] leading-tight text-[var(--text)]">
                Spoken English and IELTS coaching for students who want visible improvement, not average classes.
              </p>
              <p className="text-muted mt-6 max-w-2xl text-lg leading-8 md:text-xl">
                Build confident communication, sharper interview presence, and stronger IELTS performance through focused mentoring, live speaking practice, and disciplined feedback.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a className="cta-button cta-primary" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
                  Book a Free Demo <HiArrowUpRight />
                </a>
                <a className="cta-button cta-secondary" href="#courses">
                  Explore Programs <HiPlayCircle />
                </a>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="stat-chip">
                  <div className="text-xs uppercase tracking-[0.24em] text-[var(--sand)]">Spoken English</div>
                  <div className="mt-2 font-serif text-2xl">Real fluency practice</div>
                </div>
                <div className="stat-chip">
                  <div className="text-xs uppercase tracking-[0.24em] text-[var(--sand)]">IELTS prep</div>
                  <div className="mt-2 font-serif text-2xl">Mock-driven strategy</div>
                </div>
                <div className="stat-chip">
                  <div className="text-xs uppercase tracking-[0.24em] text-[var(--sand)]">Career growth</div>
                  <div className="mt-2 font-serif text-2xl">Interview confidence</div>
                </div>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {site.features.map((feature) => (
                  <div key={feature} className="feature-tile flex items-start gap-3 px-4 py-3 text-sm text-[var(--muted)]">
                    <HiCheckBadge className="mt-0.5 shrink-0 text-[var(--accent)]" size={18} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative"
            >
              <div className="surface-strong relative overflow-hidden rounded-[2rem] p-6 md:p-8">
                <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-[rgba(198,164,106,0.1)] blur-3xl" />
                <div className="relative">
                  <div className="text-sm uppercase tracking-[0.32em] text-[var(--accent-soft)]">Premium Learning Experience</div>
                  <div className="mt-4 font-serif text-4xl leading-tight">
                    Coaching that feels structured, serious, and worth showing up for.
                  </div>
                  <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <div className="rounded-[1.4rem] border border-[rgba(198,164,106,0.12)] bg-white/5 p-4">
                      <div className="text-sm text-[rgba(247,239,223,0.68)]">Formats</div>
                      <div className="mt-2 text-xl font-bold">Offline, online, hybrid</div>
                    </div>
                    <div className="rounded-[1.4rem] border border-[rgba(198,164,106,0.12)] bg-white/5 p-4">
                      <div className="text-sm text-[rgba(247,239,223,0.68)]">Approach</div>
                      <div className="mt-2 text-xl font-bold">High practice, high feedback</div>
                    </div>
                    <div className="rounded-[1.4rem] border border-[rgba(198,164,106,0.12)] bg-white/5 p-4 md:col-span-2">
                      <div className="text-sm text-[rgba(247,239,223,0.68)]">What students notice</div>
                      <div className="mt-2 text-lg font-semibold">
                        Cleaner speaking, stronger confidence, better interview presence, and calmer IELTS performance.
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 rounded-[1.4rem] border border-[rgba(198,164,106,0.12)] bg-[rgba(255,255,255,0.03)] px-4 py-4 text-sm text-[rgba(247,239,223,0.78)]">
                    Every learner begins with goal-mapping, a level check, and a recommendation that fits their timeline and confidence level.
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
