import { useState } from "react";
import { ExternalLink } from "lucide-react";
import type { ProjectEntry, ProjectImage } from "@/shared/data/projects";
import { DemoCredentials } from "./DemoCredentials";

/**
 * Returns true if the URL points to a host other than jandexter.me
 * or its subdomains (read.jandexter.me, projects.jandexter.me, etc.)
 */
export function isExternalLink(url: string): boolean {
  try {
    const { hostname } = new URL(url);
    return (
      hostname !== "jandexter.me" && !hostname.endsWith(".jandexter.me")
    );
  } catch {
    // If URL parsing fails, treat as external for safety
    return true;
  }
}

interface ProjectCardProps {
  entry: ProjectEntry;
  onImageClick?: (image: ProjectImage) => void;
}

export function ProjectCard({ entry, onImageClick }: ProjectCardProps) {
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  const handleImageError = (src: string) => {
    setFailedImages((prev) => new Set(prev).add(src));
  };

  const hasLinks = entry.links && entry.links.length > 0;
  const hasImages = entry.images && entry.images.length > 0;

  return (
    <article className="bg-card border-3 border-primary shadow-[6px_6px_0px_0px_#1a1a1a] dark:shadow-[6px_6px_0px_0px_#ffffff] overflow-hidden">
      {/* Header: tag, title, description */}
      <div className="p-6">
        <span
          className="text-xs tracking-widest text-muted-foreground uppercase"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          {entry.tag}
        </span>
        <h2
          className="mt-1 mb-3"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "1.5rem",
          }}
        >
          {entry.title}
        </h2>
        <p
          className="text-muted-foreground text-sm mb-4"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {entry.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {entry.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2 py-1 border-2 border-primary bg-muted"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        {hasLinks && (
          <div className="flex flex-wrap gap-2 mb-4">
            {entry.links!.map((link) => {
              const external = isExternalLink(link.url);
              return (
                <a
                  key={link.label}
                  href={link.url}
                  rel="noreferrer noopener"
                  {...(external ? { target: "_blank" } : {})}
                  className="inline-flex items-center gap-1.5 text-xs px-3 py-2 border-2 border-primary bg-card hover:bg-secondary transition-colors"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                >
                  {link.label}
                  {external && <ExternalLink size={12} aria-hidden="true" />}
                </a>
              );
            })}
          </div>
        )}

        {/* Demo Credentials */}
        {entry.demoCredentials && entry.demoCredentials.length > 0 && (
          <DemoCredentials credentials={entry.demoCredentials} />
        )}
      </div>

      {/* Images */}
      {hasImages && (
        <div className="px-6 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {entry.images!.map((image) => {
              const hasFailed = failedImages.has(image.src);

              if (hasFailed) {
                return (
                  <div
                    key={image.src}
                    className="border-2 border-primary bg-muted flex items-center justify-center p-4"
                    style={{ aspectRatio: "16 / 9" }}
                  >
                    <span
                      className="text-sm text-muted-foreground text-center"
                      style={{ fontFamily: "'Space Mono', monospace" }}
                    >
                      {image.alt}
                    </span>
                  </div>
                );
              }

              return (
                <button
                  key={image.src}
                  type="button"
                  className="border-2 border-primary bg-muted overflow-hidden cursor-zoom-in focus:outline-2 focus:outline-offset-2 focus:outline-ring"
                  style={{ aspectRatio: "16 / 9" }}
                  onClick={() => onImageClick?.(image)}
                  aria-label={`Enlarge image: ${image.alt}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    onError={() => handleImageError(image.src)}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </article>
  );
}
