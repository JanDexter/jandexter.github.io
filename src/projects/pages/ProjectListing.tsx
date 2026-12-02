import { useState, useRef } from "react";
import { projects } from "@/shared/data/projects";
import { ProjectCard } from "../components/ProjectCard";
import ImageLightbox from "../components/ImageLightbox";
import { MetaHead } from "@/shared/components/MetaHead";
import { getProjectsLandingMeta } from "@/shared/lib/meta-helpers";

export default function ProjectListing() {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-12">
      <MetaHead meta={getProjectsLandingMeta()} />
      <h1
        className="text-3xl sm:text-4xl font-bold mb-8"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Projects
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            entry={project}
            onImageClick={(image) => {
              setLightboxImage(image);
            }}
          />
        ))}
      </div>

      <ImageLightbox
        src={lightboxImage?.src ?? ""}
        alt={lightboxImage?.alt ?? ""}
        isOpen={lightboxImage !== null}
        onClose={() => setLightboxImage(null)}
        triggerRef={triggerRef}
      />
    </div>
  );
}
