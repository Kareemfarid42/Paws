import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/data/services";

export default function ServicesPage() {
  return (
    <>
      <div className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> / Services
        </div>
        <div className="center">
          <div className="eyebrow">Our complete portfolio</div>
          <h1 style={{ fontSize: 45 }}>Find the right care for your pet.</h1>
          <p>Explore each service and send us an inquiry when you are ready.</p>
        </div>
        <div className="cards">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>

      <section
        className="section center"
        style={{ background: "var(--pale)", marginTop: 55 }}
      >
        <div className="wrap">
          <h2>Not sure what you need?</h2>
          <p>
            Tell us about your pet and we&apos;ll help you find the right
            service.
          </p>
          <Link className="btn" href="/contact">
            Get personalized help â†’
          </Link>
        </div>
      </section>
    </>
  );
}