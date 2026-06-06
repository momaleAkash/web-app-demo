import Hero from "../components/Hero";
import Counters from "../components/Counters";
import Courses from "../components/Courses";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import LeadForm from "../components/LeadForm";
import InstagramFeed from "../components/InstagramFeed";
import Seo from "../seo/Seo";
import { highlights, outcomes, site } from "../assets/siteData";
import { motion } from "framer-motion";

function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.fullName,
    url: site.domain,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressCountry: "IN",
    },
    sameAs: [site.instagram],
  };

  return (
    <>
      <Seo
        title="Spoken English & IELTS Classes"
        description="Infinity Academy offers premium spoken English and IELTS coaching with practical speaking drills, mock tests, and confidence-building mentorship."
        path="/"
        image="/og-cover.svg"
        jsonLd={jsonLd}
      />
      <div className="hero-stage">
        <Hero />
        <Counters />
      </div>
      <Courses />
      <section className="section pt-2">
        <div className="container-shell">
          <div className="grid gap-5 lg:grid-cols-3">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`rounded-[1.8rem] p-6 ${index === 1 ? "surface-strong" : "glass-panel bg-white/60"}`}
              >
                <div className={`text-sm uppercase tracking-[0.24em] ${index === 1 ? "text-[var(--accent-soft)]" : "text-[var(--accent)]"}`}>
                  Why it works
                </div>
                <h2 className="mt-4 font-serif text-3xl">{item.title}</h2>
                <p className="text-muted mt-4 leading-8">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Testimonials />
      <section className="section pt-0">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="surface-strong rounded-[1.8rem] p-6 md:p-8">
              <span className="eyebrow">What Changes</span>
              <h2 className="section-title mt-4">This is what a better coaching experience should lead to.</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {outcomes.map((item) => (
                  <div key={item} className="rounded-[1.4rem] border border-white/8 bg-white/6 p-4 text-[rgba(247,242,232,0.78)]">
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-8 section-divider" />
              <p className="mt-6 max-w-2xl text-[rgba(247,242,232,0.78)] leading-8">
                Infinity Academy is strongest when the classroom feels demanding, supportive, and alive. That balance is what helps beginners open up and ambitious learners level up.
              </p>
            </div>
            <LeadForm compact />
          </div>
        </div>
      </section>
      <FAQ />
      <InstagramFeed />
    </>
  );
}

export default Home;
