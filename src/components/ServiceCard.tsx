import type { Service } from '@/data/services';
import { Icon } from '@/components/Icon';

interface ServiceCardProps {
  service: Service;
  onEnquire: (service: Service) => void;
}

export function ServiceCard({ service, onEnquire }: ServiceCardProps) {
  return (
    <article className="card-hover group relative flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-7 shadow-card">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-5 font-display text-5xl font-extrabold text-brand-50 transition-colors group-hover:text-brand-100"
      >
        {service.number}
      </span>
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-green transition-colors group-hover:bg-brand-green group-hover:text-white">
        <Icon name={service.icon} className="text-2xl" />
      </span>
      <h3 className="mt-5 pr-14 font-display text-lg font-bold leading-snug text-brand-navy">
        {service.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-muted">
        {service.description}
      </p>
      {service.tags && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        onClick={() => onEnquire(service)}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-green transition-colors hover:text-brand-dark"
      >
        Discuss this service
        <Icon name="bi-arrow-right" className="transition-transform group-hover:translate-x-0.5" />
      </button>
    </article>
  );
}