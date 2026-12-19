import { MessageCircle } from "lucide-react";
import "../../styles/WhatsAppButton.css";

export default function WhatsAppButton() {
  const whatsappNumber = "919527691825"; // Country code + number without '+' or spaces

  const message = encodeURIComponent(
    "Hello Mane & Shinde Associates, I would like to enquire about legal services."
  );

  if (!whatsappNumber) return null;

  return (
    <a
      className="chambers-wa-dock"
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Contact us on WhatsApp"
    >
      <span className="chambers-wa-drawer" aria-hidden="true">
        <span className="chambers-wa-eyebrow">CHAMBERS DESK</span>
        <strong className="chambers-wa-label">WhatsApp Enquiry</strong>
      </span>

      <span className="chambers-wa-seal">
        <span className="chambers-wa-sq-frame" aria-hidden="true">
          <MessageCircle size={19} strokeWidth={1.85} />
        </span>
      </span>
    </a>
  );
}
