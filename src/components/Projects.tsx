import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Github, FileText, Star } from "lucide-react";
import { projects } from "@/content/projects";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const DevpostIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="h-4 w-4" aria-hidden="true">
    <path fill="#13b5ec" d="M8 18.5 20 6h24l12 12.5-12 27.5H20z" />
    <path fill="#fff" d="M25 20h9.5c6.2 0 10.5 3.9 10.5 11s-4.2 11-10.4 11H25zm9.4 17.3c3.7 0 5.8-2.7 5.8-6.3 0-3.7-2.1-6.3-5.8-6.3H30v12.6z" />
  </svg>
);

type ProjectFilter = "all" | "software" | "ml" | "embedded" | "school";

const PROJECT_FILTERS: { value: ProjectFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "software", label: "Software" },
  { value: "ml", label: "AI/ML" },
  { value: "embedded", label: "Embedded" },
  { value: "school", label: "School" },
];

// In the All tab, projects after this one sit behind "See more". Other tabs always show everything.
const COLLAPSE_AFTER = "spatial-mapper";

export const Projects = () => {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [showMore, setShowMore] = useState(false);

  // projects.ts is already in display order, so filtering keeps that order.
  const filteredProjects = useMemo(() => {
    if (filter === "all") return projects;
    if (filter === "school") return projects.filter((p) => p.category === "school");

    return projects.filter((p) => p.category === "personal" && p.subcategory === filter);
  }, [filter]);

  const cut = filter === "all" ? projects.findIndex((p) => p.id === COLLAPSE_AFTER) + 1 : 0;
  const hiddenCount = cut > 0 ? filteredProjects.length - cut : 0;
  const visibleProjects = hiddenCount > 0 && !showMore ? filteredProjects.slice(0, cut) : filteredProjects;

  return (
    <section id="projects" className="py-24 px-6 sm:px-8 lg:px-12">
      <div className="container mx-auto max-w-7xl">
        {/* Title */}
        <h2 className="text-5xl sm:text-6xl md:text-7xl font-light mb-6">
          Projects
        </h2>

        {/* Category Filters */}
        <div className="mb-12 flex flex-wrap items-center gap-2">
          {PROJECT_FILTERS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              aria-pressed={filter === value}
              className={`px-3 py-1.5 text-sm rounded-md border font-light transition
                ${filter === value
                  ? "bg-foreground text-background border-foreground"
                  : "bg-transparent text-foreground border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5"
                }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visibleProjects.map((project) => {
            const githubLink = project.externalLinks?.find((link) => link.label === "GitHub");
            const devpostLink = project.externalLinks?.find((link) => link.label === "Devpost");
            const paperLink = project.externalLinks?.find((link) => link.label === "Paper");
            const primaryRepoLink = project.id === "pawgress" ? devpostLink ?? githubLink : paperLink ?? githubLink;

            return (
              <Dialog key={project.id}>
                <DialogTrigger asChild>
                  <div
                    className={`group cursor-pointer flex flex-col h-full rounded-lg overflow-hidden transition-shadow ${
                      project.featured
                        ? "ring-1 ring-foreground/35 shadow-[0_0_24px_-8px_hsl(var(--foreground)/0.35)] hover:ring-foreground/60"
                        : "ring-1 ring-transparent hover:ring-foreground/20"
                    }`}
                  >
                    {/* Image Section - Light Gray Background */}
                    <div className="relative w-full overflow-hidden bg-gray-200 aspect-[16/9]">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover scale-102 group-hover:scale-110 transition-transform duration-500"
                      />
                      {project.featured && (
                        <span className="absolute left-2 top-2 flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded bg-background/85 text-foreground border border-foreground/25 backdrop-blur-sm">
                          <Star className="w-3 h-3 fill-current" /> Featured
                        </span>
                      )}
                    </div>

                    {/* Content Section - Dark Gray Background */}
                    <div className="flex flex-col flex-1 bg-secondary p-4">
                      {/* Title + Badge */}
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="text-lg font-light text-foreground leading-tight">
                          {project.title}
                        </h3>
                        {project.badge && (
                          <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded bg-amber-500/15 text-amber-400 border border-amber-500/30 whitespace-nowrap">
                            {project.badge}
                          </span>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-xs text-muted-foreground font-light mb-4 flex-1 leading-relaxed line-clamp-3">
                        {project.description}
                      </p>

                      {/* Buttons */}
                      <div className="flex gap-2">
                        <button className="flex-1 py-2 px-3 text-sm rounded-md bg-foreground text-background border border-foreground font-light hover:opacity-90 transition-opacity">
                          View Project
                        </button>
                        {primaryRepoLink && (
                          <a
                            href={primaryRepoLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={primaryRepoLink.label}
                            className="py-2 px-3 rounded-md border border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 transition-all flex items-center justify-center"
                          >
                            {primaryRepoLink.label === "Devpost" ? (
                              <DevpostIcon />
                            ) : primaryRepoLink.label === "Paper" ? (
                              <FileText className="w-4 h-4 text-foreground" />
                            ) : (
                              <Github className="w-4 h-4 text-foreground" />
                            )}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </DialogTrigger>

                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader className="flex flex-row items-start justify-between gap-4">
                    <div>
                      <DialogTitle className="text-2xl font-semibold">{project.title}</DialogTitle>
                    </div>

                    {primaryRepoLink && (
                      <Button
                        asChild
                        variant="default"
                        className="group bg-foreground text-background hover:opacity-90"
                      >
                        <a
                          href={primaryRepoLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2"
                        >
                          {primaryRepoLink.label === "Devpost" ? (
                            <>
                              <DevpostIcon />
                              <span>Devpost</span>
                            </>
                          ) : primaryRepoLink.label === "Paper" ? (
                            <>
                              <FileText className="h-4 w-4" />
                              <span>Paper</span>
                            </>
                          ) : (
                            <>
                              <Github className="h-4 w-4" />
                              <span>GitHub</span>
                            </>
                          )}
                        </a>
                      </Button>
                    )}
                  </DialogHeader>

                  <div className="space-y-6">
                    {/* Image/Video Carousel */}
                    {project.images.length > 0 && (
                      <Carousel className="w-full">
                        <CarouselContent>
                          {project.images.map((media, i) => {
                            const isYoutube = media.includes("youtube.com") || media.includes("youtu.be");
                            const isVideo = /\.(mp4|webm|mov)$/i.test(media);
                            return (
                              <CarouselItem key={i}>
                                <div className="flex items-center justify-center bg-transparent rounded-lg overflow-hidden">
                                  {isYoutube ? (
                                    <div className="relative w-full aspect-video">
                                      <iframe
                                        className="absolute top-0 left-0 w-full h-full rounded-lg"
                                        src={media.replace("watch?v=", "embed/")}
                                        title={`${project.title} Video ${i + 1}`}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                      ></iframe>
                                    </div>
                                  ) : isVideo ? (
                                    <div className="relative w-full aspect-video">
                                      <video
                                        className="absolute top-0 left-0 w-full h-full rounded-lg"
                                        src={media}
                                        title={`${project.title} Video ${i + 1}`}
                                        controls
                                        playsInline
                                      />
                                    </div>
                                  ) : (
                                    <img
                                      src={media}
                                      alt={`${project.title} - Image ${i + 1}`}
                                      className="w-full h-auto max-h-[400px] object-contain"
                                    />
                                  )}
                                </div>
                              </CarouselItem>
                            );
                          })}
                        </CarouselContent>
                        <CarouselPrevious className="left-2" />
                        <CarouselNext className="right-2" />
                      </Carousel>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="text-muted-foreground leading-relaxed">{project.overview}</p>

                    {project.details && project.details.length > 0 && (
                      <div className="space-y-2">
                        {project.details.map((detail, i) => (
                          <p
                            key={i}
                            className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed"
                          >
                            {detail}
                          </p>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {project.externalLinks
                        ?.filter((link) => link.label !== "GitHub" && link.label !== primaryRepoLink?.label)
                        .map((link, i) => (
                          <Button key={i} asChild variant="outline" className="group">
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2"
                            >
                              {link.label === "Devpost" ? (
                                <>
                                  <DevpostIcon />
                                  <span>Devpost</span>
                                </>
                              ) : (
                                <>
                                  {link.label}
                                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </>
                              )}
                            </a>
                          </Button>
                        ))}
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            );
          })}
        </div>

        {hiddenCount > 0 && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setShowMore((v) => !v)}
              aria-expanded={showMore}
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-md border border-foreground/20 font-light hover:border-foreground/40 hover:bg-foreground/5 transition"
            >
              {showMore ? "Show less" : `See more (${hiddenCount})`}
              <ChevronDown className={`w-4 h-4 transition-transform ${showMore ? "rotate-180" : ""}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
