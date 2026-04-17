import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Briefcase, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AvailabilityStrip } from "@/components/navigator/AvailabilityStrip";
import { CertificationBadge } from "@/components/navigator/CertificationBadge";
import { LanguagePills } from "@/components/navigator/LanguagePills";
import { PriceTag } from "@/components/navigator/PriceTag";
import { ReviewList } from "@/components/navigator/ReviewList";
import { CERTIFICATIONS } from "@/data/certifications";
import { NAVIGATORS, NAVIGATOR_BY_ID } from "@/data/navigators";

export function generateStaticParams() {
  return NAVIGATORS.map((n) => ({ id: n.id }));
}

export default function NavigatorDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const navigator = NAVIGATOR_BY_ID[params.id];
  if (!navigator) notFound();

  return (
    <article className="relative pb-28 md:pb-0">
      <div className="relative h-64 w-full bg-muted md:h-80">
        <Image
          src={navigator.photoUrl}
          alt={navigator.name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 900px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent" />
        <Link
          href="/"
          className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-background/90 backdrop-blur hover:bg-background"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
      </div>

      <div className="mx-auto w-full max-w-2xl px-4 md:max-w-none md:px-8">
        <header className="-mt-8 rounded-3xl border border-border/60 bg-card p-6 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold leading-tight md:text-3xl">
                {navigator.name}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground md:text-base">
                {navigator.tagline}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1 text-sm">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-terracotta text-terracotta" />
                <span className="font-semibold">
                  {navigator.rating.toFixed(1)}
                </span>
                <span className="text-muted-foreground">
                  ({navigator.reviewCount})
                </span>
              </div>
              <PriceTag
                amountUsd={navigator.hourlyRateUsd}
                minutes={navigator.sessionLengthMin}
              />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1">
              {navigator.fromCountry.flag} {navigator.fromCountry.name}
            </span>
            <span>→</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1">
              {navigator.livesInCountry.flag} {navigator.livesInCountry.name}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1">
              <Briefcase className="h-3.5 w-3.5" />
              {navigator.yearsExperience} yrs
            </span>
          </div>
          <div className="mt-3">
            <LanguagePills languages={navigator.languages} />
          </div>
          <div className="mt-6 hidden md:block">
            <Button asChild size="lg" className="w-full md:w-auto">
              <Link href={`/book/${navigator.id}`}>Book a session</Link>
            </Button>
          </div>
        </header>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">About</h2>
          <div className="mt-3 space-y-4 text-sm leading-relaxed text-foreground/90 md:text-base">
            {navigator.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Specialties</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {navigator.specialties.map((s) => (
              <Badge key={s} variant="muted">
                {s}
              </Badge>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Credentials</h2>
          <ul className="mt-3 flex flex-col gap-3">
            {navigator.certifications.map((code) => {
              const c = CERTIFICATIONS[code];
              return (
                <li
                  key={code}
                  className="rounded-2xl border border-border/60 bg-card p-4"
                >
                  <div className="flex items-center gap-2">
                    <CertificationBadge code={code} />
                    <span className="text-sm font-semibold">{c.fullName}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {c.description} <span className="italic">— {c.issuer}</span>
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Approach</h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground/90 md:text-base">
            {navigator.approach}
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Pick a time</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Next 7 days · all times in your local timezone.
          </p>
          <div className="mt-4">
            <AvailabilityStrip
              navigatorId={navigator.id}
              slots={navigator.availabilitySlots}
            />
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">
            Reviews ({navigator.reviewCount})
          </h2>
          <div className="mt-3">
            <ReviewList reviewIds={navigator.reviewIds} />
          </div>
        </section>
      </div>

      <div className="fixed inset-x-0 bottom-16 z-20 border-t border-border/60 bg-background/95 p-4 backdrop-blur safe-bottom md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <PriceTag
            amountUsd={navigator.hourlyRateUsd}
            minutes={navigator.sessionLengthMin}
          />
          <Button asChild size="lg">
            <Link href={`/book/${navigator.id}`}>Book a session</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
