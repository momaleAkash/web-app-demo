import { motion } from "framer-motion";

function PageHero({ eyebrow, title, description }) {
  return (
    <section className="section pb-3 pt-10">
      <div className="container-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-panel rounded-[2rem] p-7 md:p-10"
        >
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="section-title mt-5 max-w-4xl">{title}</h1>
          <p className="text-muted mt-5 max-w-3xl text-lg leading-8">{description}</p>
        </motion.div>
      </div>
    </section>
  );
}

export default PageHero;
