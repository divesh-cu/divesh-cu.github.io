import type { ImagingModality } from '@/data/imaging';
import { Icon } from '@/components/Icon';

interface ImagingCardProps {
  modality: ImagingModality;
}

export function ImagingCard({ modality }: ImagingCardProps) {
  return (
    <article className="card-hover flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-7 shadow-card">
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-green to-brand-teal text-white">
          <Icon name={modality.icon} className="text-2xl" />
        </span>
        <span className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
          {modality.items.length} examinations
        </span>
      </div>
      <h3 className="mt-5 font-display text-xl font-bold text-brand-navy">
        {modality.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-muted">
        {modality.description}
      </p>
      <ul className="mt-5 grid flex-1 gap-2.5">
        {modality.items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2.5 rounded-xl border border-brand-50 bg-brand-mist/60 px-3.5 py-2.5 text-sm font-medium text-brand-ink/85"
          >
            <Icon name="bi-check-circle-fill" className="shrink-0 text-brand-green" />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}