import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiArrowLongRight } from "react-icons/hi2";
import { courses } from "../assets/siteData";

function Courses() {
  return (
    <section id="courses" className="section">
      <div className="container-shell">
        <div className="mb-8 max-w-3xl">
          <span className="eyebrow">Programs</span>
          <h2 className="section-title mt-4">Programs built around outcomes students can actually feel.</h2>
          <p className="text-muted mt-4 text-lg leading-8">
            Every format is designed to convert learning into speaking ability, exam confidence, and stronger self-presentation.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {courses.map((course, index) => (
            <motion.article
              key={course.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-panel rounded-[1.8rem] bg-white/60 p-6"
            >
              <div className="text-sm uppercase tracking-[0.24em] text-[var(--accent)]">{course.duration}</div>
              <h3 className="mt-4 font-serif text-3xl">{course.title}</h3>
              <p className="text-muted mt-4 leading-7">{course.description}</p>
              <div className="mt-6 space-y-3">
                {course.bullets.map((bullet) => (
                  <div key={bullet} className="rounded-2xl bg-[rgba(255,255,255,0.6)] px-4 py-3 text-sm text-[var(--muted)]">
                    {bullet}
                  </div>
                ))}
              </div>
              <Link className="mt-7 inline-flex items-center gap-2 font-semibold text-[var(--accent)]" to={course.slug}>
                Learn more <HiArrowLongRight />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Courses;
