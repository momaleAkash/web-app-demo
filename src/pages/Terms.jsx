import PageHero from "../components/PageHero";
import Seo from "../seo/Seo";

function Terms() {
  return (
    <>
      <Seo
        title="Terms & Conditions"
        description="Review the terms and conditions for using Infinity Academy’s website, enrolment information, and communication channels."
        path="/terms"
        image="/og-cover.svg"
      />
      <PageHero
        eyebrow="Terms & Conditions"
        title="Use of this website means you agree to basic fair-use and informational terms."
        description="These terms help set expectations for website usage, informational content, and enquiry interactions with Infinity Academy."
      />
      <section className="section pt-2">
        <div className="container-shell glass-panel legal-copy rounded-[1.8rem] p-6 md:p-8">
          <p>The content on this website is provided for general informational and promotional purposes related to Infinity Academy’s spoken English and IELTS services.</p>
          <p>Course structures, timing, pricing, faculty availability, and promotional offers may change without prior notice. Enrolment remains subject to seat availability and academy policies.</p>
          <p>You agree not to misuse the website, submit false information, interfere with website operations, or use academy content in a misleading or unauthorized way.</p>
          <p>Any intellectual property, branding, text, or media on this website remains the property of Infinity Academy or its respective owners unless otherwise stated.</p>
          <p>These terms are governed by applicable laws of India. Any disputes arising from website use shall be subject to the jurisdiction of competent courts in India.</p>
        </div>
      </section>
    </>
  );
}

export default Terms;
