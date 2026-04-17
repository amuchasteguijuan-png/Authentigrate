import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CONTENT, CONTENT_BY_ID } from "@/data/content";
import { formatVideoDuration } from "@/lib/format";

export function generateStaticParams() {
  return CONTENT.map((c) => ({ id: c.id }));
}

export default function ContentDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const item = CONTENT_BY_ID[params.id];
  if (!item) notFound();

  return (
    <article className="mx-auto w-full max-w-2xl px-4 py-6 md:max-w-3xl md:px-8">
      <Link
        href="/content"
        className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to content
      </Link>
      <Badge variant="accent" className="mb-3">
        {item.category}
      </Badge>
      <h1 className="text-3xl font-semibold leading-tight md:text-4xl">
        {item.title}
      </h1>
      <p className="mt-3 text-base text-muted-foreground md:text-lg">
        {item.excerpt}
      </p>

      <div className="mt-5 flex items-center gap-3 text-sm text-muted-foreground">
        <Image
          src={item.authorAvatar}
          alt={item.author}
          width={36}
          height={36}
          className="h-9 w-9 rounded-full object-cover"
        />
        <div>
          <p className="font-medium text-foreground">{item.author}</p>
          <p className="inline-flex items-center gap-1 text-xs">
            <Clock className="h-3 w-3" />
            {item.readMinutes
              ? `${item.readMinutes} min read`
              : item.videoDurationSec
                ? `${formatVideoDuration(item.videoDurationSec)} video`
                : ""}
          </p>
        </div>
      </div>

      <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-muted">
        <Image
          src={item.coverUrl}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover"
          priority
        />
        {item.type === "video" && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <button
              type="button"
              aria-label="Play video"
              className="flex h-16 w-16 items-center justify-center rounded-full bg-background/95 shadow-lg transition-transform hover:scale-105"
            >
              <Play className="ml-1 h-7 w-7 fill-foreground text-foreground" />
            </button>
          </div>
        )}
      </div>

      <div className="prose prose-neutral mt-8 max-w-none space-y-5 text-base leading-relaxed text-foreground/90 md:text-lg">
        {item.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </article>
  );
}
