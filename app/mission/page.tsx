'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Target,
  Heart,
  Sparkles,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';

type Value = {
  icon: LucideIcon;
  title: string;
  body: string;
};

const VALUES: Value[] = [
  {
    icon: Heart,
    title: 'Built Around You',
    body: 'Every recommendation starts with your preferences, not a generic top-10 list written for everyone.',
  },
  {
    icon: Sparkles,
    title: 'Powered By AI',
    body: "We use real place data and AI matching to surface spots that actually fit your interests — not just what's popular.",
  },
  {
    icon: Target,
    title: 'Less Scrolling, More Traveling',
    body: "No more digging through blogs and review sites. Tell us what you like, and we'll do the research for you.",
  },
];

const useInView = (threshold = 0.2) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
};

const ValueCard = ({
  icon: Icon,
  title,
  body,
  delay,
}: Value & { delay: number }) => {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: isInView ? `${delay}ms` : '0ms' }}
      className={`group rounded-2xl border border-border bg-card p-8 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-primary/30 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <Icon size={22} />
      </div>
      <h3 className="mb-2 text-xl font-semibold text-foreground">{title}</h3>
      <p className="leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
};

const MissionPage = () => {
  const { ref: heroRef, isInView: heroInView } = useInView(0.1);
  const { ref: storyRef, isInView: storyInView } = useInView();
  const { ref: ctaRef, isInView: ctaInView } = useInView();

  return (
    <div className="w-full bg-background">
      <section className="w-full border-b border-border bg-muted px-6 py-16 sm:py-24 md:py-28">
        <div
          ref={heroRef}
          className={`mx-auto max-w-3xl text-center transition-all duration-700 ease-out ${
            heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="mb-4 inline-block text-sm font-semibold tracking-widest text-primary uppercase">
            Our Mission
          </span>
          <h1 className="text-4xl leading-tight font-bold tracking-tight text-foreground sm:text-5xl">
            Travel planning shouldn&apos;t feel like a second job
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            We&apos;re building a smarter way to discover places worth your time
            — matched to who you are, not a generic checklist.
          </p>
        </div>
      </section>

      <section className="w-full bg-background px-6 py-16 sm:py-20 md:py-24">
        <div
          ref={storyRef}
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ease-out ${
            storyInView
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Why we built TravelRight
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Every trip starts the same way: dozens of open tabs, conflicting
            blog posts, and reviews that don&apos;t know anything about you. We
            thought planning a trip should feel as exciting as taking one — so
            we built a tool that actually listens to your preferences and does
            the legwork, using real place data and AI to match you with spots
            you&apos;ll genuinely love.
          </p>
        </div>
      </section>

      <section className="w-full bg-muted/40 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              What we believe in
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((value, i) => (
              <ValueCard key={value.title} {...value} delay={i * 150} />
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-background px-6 py-24">
        <div
          ref={ctaRef}
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ease-out ${
            ctaInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Ready to find your next trip?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tell us what you like, and let us handle the rest.
          </p>
          <Link
            href="/gather/information"
            className={cn(buttonVariants({ size: 'lg' }), 'group mt-8')}
          >
            Plan My Trip
            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default MissionPage;
