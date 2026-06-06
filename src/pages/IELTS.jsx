import PageHero from "../components/PageHero";
import LeadForm from "../components/LeadForm";
import Seo from "../seo/Seo";

function IELTS() {
  return (
    <>
      <Seo
        title="IELTS Coaching"
        description="Prepare for IELTS with band-focused coaching, writing feedback, speaking mocks, and practical strategy from Infinity Academy."
        path="/ielts"
        image="/og-cover.svg"
      />
      <PageHero
        eyebrow="IELTS Coaching"
        title="Train smarter for every IELTS module with band-focused strategy and mock performance review."
        description="Whether you need Academic or General Training, our IELTS program is built to improve timing, task understanding, speaking quality, and score consistency."
      />
      <section className="section">
        <div className="container-shell grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="glass-panel rounded-[1.8rem] p-6 md:p-8">
            <h2 className="font-serif text-4xl">How we prepare you</h2>
            <div className="mt-6 space-y-4">
              {[
                "Listening tactics for focus, note recognition, and distraction control",
                "Reading strategies for skimming, scanning, and time management",
                "Writing correction on coherence, grammar, and task response",
                "Speaking mock interviews with confidence and idea-development coaching",
                "Regular full-length tests to simulate exam pressure and pacing",
              ].map((item) => (
                <div key={item} className="rounded-[1.4rem] bg-[rgba(255,255,255,0.04)] p-4 text-[var(--muted)]">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <LeadForm title="Ask about IELTS coaching" />
        </div>
      </section>
    </>
  );
}

export default IELTS;
