import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PrivateTourList from "@/components/PrivateTourList";

export const metadata: Metadata = {
  title: "Private Tours",
  description:
    "Four ready-made private day tours from Sydney: Hunter Valley food and wine, the Blue Mountains, an oyster farm and wildlife park, and Sydney's beaches. Your own driver, guide and chef, for 2 to 16 guests.",
  alternates: { canonical: "/private-tours" },
};

export default function PrivateToursPage() {
  return (
    <>
      <section
        className="page-hero"
        style={{ backgroundImage: "url(/images/SYDNEY080118_0037-1.jpg)" }}
      >
        <div className="wrap">
          <span className="eyebrow">Just your group</span>
          <h1>Private Tours</h1>
          <p>
            Four ready-made days out of Sydney, each with your very own
            driver, guide and chef. One all-inclusive price, nothing to plan.
          </p>
        </div>
      </section>

      <section className="pad">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Pick your day</span>
            <h2>Our private tours</h2>
            <p>
              Pickup from your own accommodation, food and tastings all
              included. Download a brochure to print or send to a guest.
            </p>
          </div>
          <PrivateTourList />
        </div>
      </section>

      <section className="pad" id="enquire">
        <div className="wrap" style={{ maxWidth: 560 }}>
          <div className="sec-head">
            <span className="eyebrow">Check availability</span>
            <h2>Send an enquiry</h2>
            <p>
              Tell us your tour, group and date, and Jimmy will confirm. Want
              something different? Say so in the message.
            </p>
          </div>
          <div className="contact-form">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
