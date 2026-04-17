"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, Star } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CertificationBadge } from "./CertificationBadge";
import { LanguagePills } from "./LanguagePills";
import { PriceTag } from "./PriceTag";
import type { Navigator } from "@/types";
import { cn } from "@/lib/utils";

export function NavigatorCard({ navigator }: { navigator: Navigator }) {
  const [saved, setSaved] = useState(false);
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md animate-fade-in">
      <div className="relative aspect-[4/3] w-full bg-muted">
        <Image
          src={navigator.photoUrl}
          alt={navigator.name}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover"
        />
        <button
          type="button"
          aria-label={saved ? "Unsave" : "Save"}
          onClick={(e) => {
            e.preventDefault();
            setSaved((v) => !v);
          }}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-background/90 backdrop-blur hover:bg-background"
        >
          <Bookmark
            className={cn(
              "h-5 w-5",
              saved ? "fill-terracotta text-terracotta" : "text-foreground",
            )}
          />
        </button>
        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium backdrop-blur">
          <span>{navigator.fromCountry.flag}</span>
          <span className="text-muted-foreground">→</span>
          <span>{navigator.livesInCountry.flag}</span>
        </div>
      </div>
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-semibold leading-tight">
              {navigator.name}
            </h3>
            <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">
              {navigator.tagline}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-terracotta text-terracotta" />
            <span className="font-semibold">{navigator.rating.toFixed(1)}</span>
            <span className="text-muted-foreground">
              ({navigator.reviewCount})
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {navigator.specialties.slice(0, 3).map((s) => (
            <Badge key={s} variant="muted">
              {s}
            </Badge>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {navigator.certifications.slice(0, 3).map((c) => (
            <CertificationBadge key={c} code={c} />
          ))}
        </div>

        <LanguagePills languages={navigator.languages} />

        <div className="mt-1 flex items-center justify-between gap-3 pt-1">
          <PriceTag
            amountUsd={navigator.hourlyRateUsd}
            minutes={navigator.sessionLengthMin}
          />
          <Button asChild size="sm">
            <Link href={`/navigator/${navigator.id}`}>View profile</Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
