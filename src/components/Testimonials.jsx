import { motion } from "framer-motion";
import { testimonials } from "../assets/siteData";

function Testimonials() {
  return (
    <section className="section">
      <div className="container-shell">
        <div className="mb-8 max-w-2xl">
          <span className="eyebrow">Success Stories</span>
          <h2 className="section-title mt-4">Students talk about results in the language of confidence.</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.blockquote
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={`rounded-[1.8rem] p-6 ${index === 1 ? "surface-strong" : "glass-panel bg-white/60"}`}
            >
              <div className={`font-serif text-4xl ${index === 1 ? "text-[var(--accent-soft)]" : "text-[var(--accent)]"}`}>"</div>
              <p className="text-muted mt-2 leading-8">{testimonial.quote}</p>
              <footer className="mt-6">
                <div className="font-semibold">{testimonial.name}</div>
                <div className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">{testimonial.role}</div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
