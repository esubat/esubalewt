"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { testimonials } from "@/lib/data"

function TestimonialCard({
  name,
  title,
  company,
  avatar,
  testimonial,
}: (typeof testimonials)[number]) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)

  const subtitle = company ? `${title} · ${company}` : title

  return (
    <figure className="flex w-72 shrink-0 flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm">
      <figcaption className="flex items-center gap-3">
        <Avatar className="size-9">
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback className="text-xs">{initials}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </figcaption>
      <blockquote className="text-sm leading-relaxed text-muted-foreground">
        &ldquo;{testimonial}&rdquo;
      </blockquote>
    </figure>
  )
}

export function Testimonial() {
  const items = [...testimonials, ...testimonials]

  return (
    <section className="w-full pt-8">
      <h2 className="pb-4 pl-2 text-2xl font-bold">Testimonials</h2>

      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max gap-4 py-1 hover:[animation-play-state:paused]">
          {items.map((testimonial, index) => (
            <TestimonialCard key={`${testimonial.name}-${index}`} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}
