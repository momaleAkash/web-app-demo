import { FaWhatsapp } from "react-icons/fa";
import { site } from "../assets/siteData";

function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-15 w-15 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_18px_45px_rgba(37,211,102,0.35)] transition hover:scale-105"
    >
      <FaWhatsapp size={30} />
    </a>
  );
}

export default WhatsAppButton;
