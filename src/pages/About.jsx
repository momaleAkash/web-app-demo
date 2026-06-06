import PageHero from "../components/PageHero";
import SectionReveal from "../components/SectionReveal";
import Seo from "../seo/Seo";

function About() {
  return (
    <>
      <Seo
        title="About"
        description="Learn about Infinity Academy’s teaching philosophy, coaching environment, and learner-focused approach to spoken English and IELTS success."
        path="/about"
        image="/og-cover.svg"
      />
      <PageHero
        eyebrow="About Us"
        title="A communication academy built around confidence, consistency, and visible progress."
        description="Infinity Academy was created to make high-quality English communication coaching feel personal, practical, and deeply motivating."
      />
      <section className="section">
        <div className="container-shell grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Our Mission",
              body: "We help learners speak with freedom, think in English more naturally, and perform better in classrooms, interviews, and IELTS exams.",
            },
            {
              title: "Our Method",
              body: "We mix concept clarity, repetition, live correction, and speaking-first drills so knowledge becomes active skill instead of passive theory.",
            },
            {
              title: "Our Promise",
              body: "Every student gets structure, honest feedback, and a respectful environment where progress matters more than perfection.",
            },
          ].map((item) => (
            <SectionReveal key={item.title} className="glass-panel rounded-[1.8rem] p-6">
              <h2 className="font-serif text-3xl">{item.title}</h2>
              <p className="text-muted mt-4 leading-8">{item.body}</p>
            </SectionReveal>
          ))}
        </div>
      </section>
    </>
  );
}

export default About;
