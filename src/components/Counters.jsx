import { useCountUp } from "../hooks/useCountUp";
import { site } from "../assets/siteData";

function CounterCard({ item }) {
  const [count, ref] = useCountUp(item.value);

  return (
    <div ref={ref} className="metrics-card text-center">
      <div className="font-serif text-5xl text-[var(--accent)] md:text-6xl">
        {count}
        {item.suffix}
      </div>
      <div className="mt-3 text-sm uppercase tracking-[0.24em] text-[rgba(247,239,223,0.66)]">{item.label}</div>
    </div>
  );
}

function Counters() {
  return (
    <section className="pb-8 pt-6 md:pb-12">
      <div className="container-wide">
        <div className="metrics-band grid gap-0 md:grid-cols-2 xl:grid-cols-4">
          {site.heroStats.map((item) => (
            <CounterCard key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Counters;
