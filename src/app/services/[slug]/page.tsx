import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES } from "@/data/services";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <div className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> / <Link href="/services">Services</Link> /{" "}
          <span>{service.title}</span>
        </div>
        <div className="service-detail">
          <div>
            <div className="eyebrow">Paws Boston pet care</div>
            <h1>{service.title}</h1>
            <p>{service.description}</p>
            <div className="detail-list">
              {service.benefits.map((benefit) => (
                <div key={benefit}>
                  <span>âœ“</span>
                  {benefit}
                </div>
              ))}
            </div>
            <div className="actions">
              <Link className="btn" href="/contact">
                Request this service â†’
              </Link>
              <a className="btn light" href="tel:+16176866805">
                â˜Ž Call us
              </a>
            </div>
          </div>
          <img src={service.image} alt={service.title} />
        </div>
      </div>

      <section className="section center" style={{ background: "#f6fafc" }}>
        <div className="wrap">
          <h2>Let&apos;s find the right care.</h2>
          <p>Send your details and our team can follow up about your needs.</p>
          <Link className="btn" href="/contact">
            Send an inquiry â†’
          </Link>
        </div>
      </section>
    </>
  );
}