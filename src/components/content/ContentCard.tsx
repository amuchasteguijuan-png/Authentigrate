import Image from "next/image";
import Link from "next/link";
import { Clock, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { ContentItem } from "@/types";
import { formatVideoDuration } from "@/lib/format";

export function ContentCard({ item }: { item: ContentItem }) {
  return (
    <Link href={`/content/${item.id}`} className="group animate-fade-in">
      <Card className="overflow-hidden transition-shadow hover:shadow-md">
        <div className="relative aspect-[16/10] w-full bg-muted">
          <Image
            src={item.coverUrl}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover"
          />
          <div className="absolute left-3 top-3">
            <Badge variant="accent">{item.category}</Badge>
          </div>
          {item.type === "video" && item.videoDurationSec && (
            <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-xs text-white">
              <Play className="h-3 w-3 fill-white" />
              {formatVideoDuration(item.videoDurationSec)}
            </div>
          )}
          {item.type === "video" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-background/90 backdrop-blur">
                <Play className="ml-1 h-6 w-6 fill-foreground text-foreground" />
              </span>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-2 p-5">
          <h3 className="line-clamp-2 text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
            {item.title}
          </h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {item.excerpt}
          </p>
          <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
            <Image
              src={item.authorAvatar}
              alt={item.author}
              width={24}
              height={24}
              className="h-6 w-6 rounded-full object-cover"
            />
            <span className="font-medium text-foreground">{item.author}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {item.readMinutes
                ? `${item.readMinutes} min read`
                : item.videoDurationSec
                  ? `${Math.ceil(item.videoDurationSec / 60)} min watch`
                  : ""}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
