import Link from "next/link";
import type { ServiceItem } from "@/data/services";

export default function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article className="card">
      <img src={service.image} alt={service.title} />
      <div className="card-body">
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <Link href={`/services/${service.slug}`}>EXPLORE SERVICE â†’</Link>
      </div>
    </article>
  );
}