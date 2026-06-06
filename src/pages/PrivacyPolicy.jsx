import PageHero from "../components/PageHero";
import Seo from "../seo/Seo";
import { site } from "../assets/siteData";

function PrivacyPolicy() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="Read Infinity Academy’s privacy policy covering data collection, contact forms, communication, and learner information handling."
        path="/privacy-policy"
        image="/og-cover.svg"
      />
      <PageHero
        eyebrow="Privacy Policy"
        title="Your information is handled with care, clarity, and limited use."
        description="This policy is intended for Indian users and explains what personal data we may collect through this website and how it may be used."
      />
      <section className="section pt-2">
        <div className="container-shell glass-panel legal-copy rounded-[1.8rem] p-6 md:p-8">
          <p>Infinity Academy may collect contact details such as your name, phone number, email address, and enquiry information when you use our forms or contact us directly.</p>
          <p>We use this information to respond to your enquiry, share batch details, provide student support, improve our services, and communicate relevant academy updates.</p>
          <p>We do not knowingly sell your personal information. We may share limited information with service providers who help us operate communication, analytics, or website functions, subject to reasonable confidentiality measures.</p>
          <p>You may contact us at {site.email} to request correction or deletion of information you have submitted, subject to applicable legal or operational requirements.</p>
          <p>This website may use cookies, embedded maps, analytics tools, and third-party links. Those services may process certain usage data according to their own privacy policies.</p>
          <p>By using this website, you consent to this policy. We may update this page from time to time, and continued use after updates constitutes acceptance of the revised policy.</p>
        </div>
      </section>
    </>
  );
}

export default PrivacyPolicy;
