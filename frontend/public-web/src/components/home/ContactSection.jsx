import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="contact-banner section-padding">
      <div className="section-container contact-banner-inner">
        <div>
          <span className="section-eyebrow">Let's Talk</span>

          <h2>
            Every matter begins
            <br />
            with a conversation.
          </h2>

          <p>
            Reach out to discuss your legal concerns and
            explore how we may assist.
          </p>
        </div>

        <div className="contact-banner-actions">
          <Link to="/contact" className="button-primary">
            Contact Our Office <ArrowUpRight size={18} />
          </Link>

          {/* <span>
            <Mail size={16} /> support@advocate.com
          </span> */}

          {/* <span>
            <Phone size={16} /> 9876543210
          </span> */}
        </div>
      </div>
    </section>
  );
}