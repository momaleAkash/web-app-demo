import PageHero from "../components/PageHero";
import LeadForm from "../components/LeadForm";
import Seo from "../seo/Seo";

function SpokenEnglish() {
  return (
    <>
      <Seo
        title="Spoken English Classes"
        description="Join Infinity Academy’s spoken English classes for fluency building, grammar clarity, vocabulary development, and confident communication practice."
        path="/spoken-english"
        image="/og-cover.svg"
      />
      <PageHero
        eyebrow="Spoken English"
        title="Build grammar, fluency, pronunciation, and speaking confidence in one focused journey."
        description="Our spoken English program is crafted for students, homemakers, professionals, and beginners who want usable English for daily life and career growth."
      />
      <section className="section">
        <div className="container-shell grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="glass-panel rounded-[1.8rem] p-6 md:p-8">
            <h2 className="font-serif text-4xl">What’s inside the program</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                "Level-based batches from beginner to advanced",
                "Grammar taught through speaking use-cases",
                "Vocabulary activation and sentence patterns",
                "Conversation labs, debates, and role plays",
                "Interview and public speaking preparation",
                "Weekly review tasks and confidence tracking",
              ].map((item) => (
                <div key={item} className="rounded-[1.4rem] bg-[rgba(255,255,255,0.04)] p-4 text-[var(--muted)]">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <LeadForm title="Ask about spoken English batches" />
        </div>
      </section>
    </>
  );
}

export default SpokenEnglish;
