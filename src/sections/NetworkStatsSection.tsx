import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/Reveal';
import { networkMetrics } from '@/data/network';

function AnimatedMetric({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const finish = () => setCount(value);
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      finish();
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const startedAt = performance.now();
        const duration = 1000;

        const animate = (now: number) => {
          const progress = Math.min((now - startedAt) / duration, 1);
          const eased = 1 - (1 - progress) ** 3;
          setCount(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(animate);
        };

        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className="font-sans text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
      <span aria-hidden="true">
        {count.toLocaleString('en-IN')}
        {suffix}
      </span>
      <span className="sr-only">
        {value.toLocaleString('en-IN')}
        {suffix}
      </span>
    </span>
  );
}

export function NetworkStatsSection() {
  return (
    <section
      id="network"
      aria-label="Healthcare network statistics"
      className="scroll-mt-24 border-y border-brand-100 bg-white py-10 sm:py-12"
    >
      <div className="container-px">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {networkMetrics.map((metric, index) => (
            <Reveal key={metric.label} delay={index * 70}>
              <article className="flex h-full items-center gap-4 rounded-2xl border border-brand-100/80 bg-brand-mist/50 px-5 py-5 sm:px-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-green">
                  <Icon name={metric.icon} className="text-xl" />
                </span>
                <div>
                  <AnimatedMetric value={metric.value} suffix={metric.suffix} />
                  <p className="mt-1 text-sm font-semibold text-brand-ink">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-xs text-brand-muted">{metric.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
