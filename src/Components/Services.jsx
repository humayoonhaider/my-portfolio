import { ArrowUpRight, CalendarCheck, LayoutDashboard, Rocket } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import "./Services.css";

const SERVICES = [
  {
    id: "management-system",
    number: "01)",
    Icon: LayoutDashboard,
    title: "Management System / Admin Dashboard",
    who: "For schools, academies, and training institutes.",
    includes: [
      "Student / member records",
      "Fees & payments tracking",
      "Attendance, exams & role-based access",
      "Search, filters & admin login",
      "Responsive dashboard your staff can use daily",
    ],
    proof: "See it in action: School MIS and the Meridian MDCAT portal below.",
  },
  {
    id: "business-website",
    number: "02)",
    Icon: CalendarCheck,
    title: "Business Website + Booking / Enquiry Flow",
    who: "For hotels, clinics, academies, and local services.",
    includes: [
      "Modern, responsive website",
      "Services / rooms listing",
      "Booking or enquiry form",
      "Email handoff for every enquiry",
      "Maps, contact setup & basic SEO",
    ],
    proof: "See it in action: the Aurelia Grand Hotel booking experience below (concept demo).",
  },
  {
    id: "custom-mern",
    number: "03)",
    Icon: Rocket,
    title: "Custom MERN Web App / MVP",
    who: "For founders who need a first working product.",
    includes: [
      "React frontend",
      "Node.js + Express REST API",
      "MongoDB database",
      "Authentication & user accounts",
      "Deployment and launch support",
    ],
    proof: "See the range: ZENVEX AI and the other selected projects below.",
  },
];

function Services() {
  const [headingRef, headingVisible] = useReveal({ threshold: 0.05 });
  const [listRef, listVisible] = useReveal({ threshold: 0.1 });

  return (
    <section className="services" id="services">
      <div
        ref={headingRef}
        className={`section-heading reveal ${headingVisible ? "is-visible" : ""}`}
      >
        <span className="section-tag">WHAT YOU CAN HIRE ME FOR</span>
        <h2>SERVICES</h2>
        <p>
          Clear, practical offers — tell me which one fits your school or
          business and we will scope it together.
        </p>
      </div>

      <div
        ref={listRef}
        className={`services-list reveal-stagger ${listVisible ? "is-visible" : ""}`}
      >
        {SERVICES.map(({ id, number, Icon, title, who, includes, proof }) => (
          <article className="service-card" key={id}>
            <span className="service-number section-tag">{number}</span>
            <span className="service-icon" aria-hidden="true">
              <Icon />
            </span>
            <h3>{title}</h3>
            <p className="service-who">{who}</p>
            <ul className="service-includes">
              {includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="service-proof">{proof}</p>
            <a href="#contactMe" className="btn-primary service-cta">
              Discuss your project <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;
