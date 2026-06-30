"use client";
import Link from "next/link";
import { MapPin, Trees, ChevronRight, Eye } from "lucide-react";

export default function PlantingLocations({ projects = [] }) {
  const fallbackProjects = [
    {
      region: "Mahajanga Province, Madagascar",
      forestType: "Mangrove Estuary Ecosystem",
      species: "Rhizophora Mucronata (Mangrove)",
      planted: "1,840,000 Trees",
      target: "2,500,000",
      progress: 73,
      status: "Active Planting",
      imgPlaceholder: "from-[var(--color-deep-green)] to-[var(--color-primary-green)]",
    },
    {
      region: "West Kalimantan, Indonesia",
      forestType: "Peatland Canopy Restoration",
      species: "Shoreabalanocarpus (Meranti), Dipterocarp",
      planted: "1,200,000 Trees",
      target: "1,500,000",
      progress: 80,
      status: "Active Planting",
      imgPlaceholder: "from-[var(--color-primary-green)] to-[var(--color-accent-yellow)]",
    },
    {
      region: "Arusha Region, Tanzania",
      forestType: "Agroforestry & Community Food Forests",
      species: "Grevillea Robusta, Avocado, Acacia",
      planted: "1,149,240 Trees",
      target: "1,200,000",
      progress: 95,
      status: "Near Completion",
      imgPlaceholder: "from-[var(--color-deep-green)] to-[var(--color-soft-cream)]",
    },
  ];
  const activeProjects = projects.length ? projects.map((project) => {
    const planted = Number(project.planted_count || 0);
    const target = Number(project.target_count || 0);
    return {
      region: project.region,
      forestType: project.forest_type,
      species: project.species,
      planted: `${planted.toLocaleString()} Trees`,
      target: target.toLocaleString(),
      progress: target ? Math.min(100, Math.round((planted / target) * 100)) : 0,
      status: project.status,
      imageUrl: project.image_url,
      imageAlt: project.image_alt || project.region,
      imgPlaceholder: "from-[var(--color-deep-green)] to-[var(--color-primary-green)]",
    };
  }) : fallbackProjects;

  return (
    <section className="py-10 bg-[var(--color-white)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold text-[var(--color-primary-green)] uppercase tracking-widest block">
              Global Reforestation Zones
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-deep-green)] tracking-tight">
              Where Your 10 Trees Take Root
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-gray-text)]">
              We partner exclusively with experienced local planting organizations to build durable, fire-resistant ecosystems that empower community employment.
            </p>
          </div>
          <button className="flex-shrink-0 inline-flex items-center space-x-2 text-sm font-bold text-[var(--color-primary-green)] bg-[var(--color-mint-bg)] px-5 py-3 rounded-full hover:bg-[var(--color-deep-green)] hover:text-[var(--color-white)] transition-all duration-300">
            <span>Explore Global Map View</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Project Card Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeProjects.map((project, i) => (
            <div 
              key={i} 
              className="bg-[var(--color-card-bg)] rounded-3xl overflow-hidden border border-[var(--color-border-soft)] hover:border-[var(--color-primary-green)]/30 transition-all duration-300 hover:shadow-xl group flex flex-col justify-between"
            >
              <div>
                {/* Visual Header Grid Mockup */}
                <div className={`h-48 w-full bg-gradient-to-br ${project.imgPlaceholder} opacity-90 p-6 flex flex-col justify-between relative overflow-hidden`}>
                  {project.imageUrl && (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-[var(--color-deep-green)]/35" />
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:24px_24px] opacity-10" />
                  
                  <span className="relative self-start text-[10px] font-bold uppercase tracking-widest text-[var(--color-deep-green)] bg-[var(--color-soft-cream)] px-3 py-1 rounded-full shadow-sm">
                    {project.status}
                  </span>

                  <div className="relative flex items-center space-x-2 text-[var(--color-white)] drop-shadow">
                    <MapPin className="w-4 h-4 text-[var(--color-accent-yellow)]" />
                    <span className="text-xs font-bold tracking-wide">{project.region}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-[var(--color-dark-text)]">{project.forestType}</h3>
                    <p className="text-xs text-[var(--color-gray-text)] mt-1">
                      <span className="font-semibold text-[var(--color-dark-text)]">Primary Species:</span> {project.species}
                    </p>
                  </div>

                  {/* Progress Metrics */}
                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-[var(--color-gray-text)]">Planted: {project.planted}</span>
                      <span className="text-[var(--color-deep-green)]">{project.progress}% Target</span>
                    </div>
                    <div className="w-full h-2 bg-[var(--color-mint-bg)] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[var(--color-primary-green)] rounded-full transition-all duration-500" 
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-right text-[var(--color-gray-text)]">Goal: {project.target} trees</p>
                  </div>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="p-6 pt-0">
                <Link href={'/single-project-page'} className="w-full bg-[var(--color-white)] hover:bg-[var(--color-mint-bg)] text-[var(--color-deep-green)] border border-[var(--color-border-soft)] py-3 rounded-xl text-xs font-bold transition-colors flex items-center justify-center space-x-2">
                  <Eye className="w-4 h-4 text-[var(--color-primary-green)]" />
                  <span>Read More</span>
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
