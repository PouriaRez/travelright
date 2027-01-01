import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import EarthOrbitLoader from './EarthOrbitLoader';

const Hero = () => {
  return (
    <section className="w-full overflow-x-hidden bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col px-4 pt-5 pb-10 sm:px-6 sm:pt-6 md:min-h-[calc(100dvh-4.75rem)] md:flex-row md:items-center md:gap-8 md:py-12 lg:gap-14">
        <div className="relative mx-auto h-[240px] w-full max-w-[300px] shrink-0 sm:h-[260px] sm:max-w-[340px] md:order-2 md:mx-0 md:h-[min(520px,68dvh)] md:max-w-none md:flex-1">
          <EarthOrbitLoader />
        </div>

        <div className="mt-5 flex flex-col items-center bg-background text-center md:order-1 md:mt-0 md:max-w-xl md:flex-1 md:items-start md:bg-transparent md:text-left">
          <h1 className="max-w-xl text-4xl leading-tight font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            It all starts here and now
          </h1>
          <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
            Plan smarter, travel further, and make every trip unforgettable.
          </p>
          <Link
            href="/gather/information"
            className={cn(
              buttonVariants({ size: 'lg' }),
              'group relative z-10 mt-6',
            )}
          >
            Plan My Trip
            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
