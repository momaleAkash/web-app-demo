import { HiEnvelope, HiMapPin, HiPhone } from "react-icons/hi2";
import PageHero from "../components/PageHero";
import LeadForm from "../components/LeadForm";
import Seo from "../seo/Seo";
import { site } from "../assets/siteData";

function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        description="Contact Infinity Academy for spoken English classes, IELTS coaching, demo bookings, batch information, and counselling support."
        path="/contact"
        image="/og-cover.svg"
      />
      <PageHero
        eyebrow="Contact"
        title="Let’s find the right batch, the right pace, and the right goal for you."
        description="Reach out for demo classes, fee details, batch timings, online options, and personalized guidance on spoken English or IELTS preparation."
      />
      <section className="section">
        <div className="container-shell grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            {[
              { icon: <HiPhone size={22} />, title: "Call Us", value: site.phone },
              { icon: <HiEnvelope size={22} />, title: "Email", value: site.email },
              { icon: <HiMapPin size={22} />, title: "Visit", value: site.address },
            ].map((item) => (
              <div key={item.title} className="glass-panel rounded-[1.8rem] p-6">
                <div className="flex items-center gap-4">
                  <div className="rounded-2xl bg-[rgba(214,179,106,0.12)] p-3 text-[var(--gold-soft)]">{item.icon}</div>
                  <div>
                    <div className="text-sm uppercase tracking-[0.22em] text-[var(--muted)]">{item.title}</div>
                    <div className="mt-1 text-lg font-semibold">{item.value}</div>
                  </div>
                </div>
              </div>
            ))}
            <div className="glass-panel overflow-hidden rounded-[1.8rem] p-2">
              <iframe
                title="Infinity Academy map"
                src={site.mapsEmbed}
                className="h-[320px] w-full rounded-[1.2rem] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <LeadForm title="Request a callback" />
        </div>
      </section>
    </>
  );
}

export default Contact;
