import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiMinusSmall, HiPlusSmall } from "react-icons/hi2";
import { faqs } from "../assets/siteData";

function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section className="section">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <span className="eyebrow">FAQs</span>
            <h2 className="section-title mt-4">Everything students usually ask before joining.</h2>
            <p className="text-muted mt-4 max-w-lg leading-8">
              Clear expectations build trust. These answers cover the most common questions around batches, teaching style, and learning format.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((item, index) => {
              const isOpen = active === index;
              return (
                <div key={item.question} className="glass-panel overflow-hidden rounded-[1.6rem] bg-white/60">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                    onClick={() => setActive(isOpen ? -1 : index)}
                  >
                    <span className="text-lg font-semibold">{item.question}</span>
                    {isOpen ? <HiMinusSmall size={22} /> : <HiPlusSmall size={22} />}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <p className="text-muted px-5 pb-5 leading-8">{item.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
