"use client"

import Image from "next/image"
import Link from "next/link"
import { FaCode } from "react-icons/fa"
import { FiExternalLink } from "react-icons/fi"
import { projects } from "@/lib/data"

function ProjectCard({
  name,
  description,
  image,
  source,
  live,
}: (typeof projects)[number]) {
  
  const imageSrc = image?.src || "/project.png"
  const bgColor = image?.bg || "bg-transparent"

  return (
    <article className="flex w-72 shrink-0 flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm">
      <div className={`relative flex h-36 w-full items-center justify-center overflow-hidden rounded-lg ${bgColor || "bg-transparent"}`}>
        <Image
          src={imageSrc}
          alt={name}
          width={224}
          height={144}
          unoptimized={imageSrc.startsWith("http")}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="min-w-0">
        <h3 className="text-sm font-semibold">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>

      {(source || live) && (
        <div className="flex flex-wrap items-center gap-2">
          {source && (
            <Link
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 rounded-lg border px-3 py-1 text-xs transition-colors hover:bg-muted"
            >
              <FaCode size={14} />
              Source
            </Link>
          )}
          {live && (
            <Link
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 rounded-lg border px-3 py-1 text-xs transition-colors hover:bg-muted"
            >
              <FiExternalLink size={14} />
              Live
            </Link>
          )}
        </div>
      )}
    </article>
  )
}

export const Projects = () => {
  return (
    <section>
      <div className="py-4 pl-2">
        <h1 className="text-2xl font-bold">Projects</h1>
      </div>

      <div className="flex flex-wrap gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>
    </section>
  )
}
