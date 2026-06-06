import PageHero from "../components/PageHero";
import Seo from "../seo/Seo";

function Disclaimer() {
  return (
    <>
      <Seo
        title="Disclaimer"
        description="Read the website disclaimer for Infinity Academy regarding educational information, results, and third-party references."
        path="/disclaimer"
        image="/og-cover.svg"
      />
      <PageHero
        eyebrow="Disclaimer"
        title="Educational outcomes vary, and website content should be read as guidance rather than guaranteed results."
        description="This disclaimer explains the limits of informational content, testimonials, and third-party integrations on this website."
      />
      <section className="section pt-2">
        <div className="container-shell glass-panel legal-copy rounded-[1.8rem] p-6 md:p-8">
          <p>Infinity Academy aims to provide accurate, useful, and updated information, but we do not warrant that all website content is complete, error-free, or always current.</p>
          <p>Student testimonials, case examples, or score references reflect individual experiences and should not be treated as guaranteed outcomes for every learner.</p>
          <p>Any decisions based on information on this website, including enrolment choices, examination planning, or communication expectations, remain your responsibility.</p>
          <p>This website may contain external links or embedded third-party services such as maps, analytics, or social media. We are not responsible for the content, accuracy, or privacy practices of those external services.</p>
        </div>
      </section>
    </>
  );
}

export default Disclaimer;
