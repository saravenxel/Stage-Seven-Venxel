import { ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { ProjectItem, RoutePath } from '../data/studioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigateContact: (path: RoutePath, prefillTopic?: string) => void;
}

export function ProjectModal({ project, onClose, onNavigateContact }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      className="fixed inset-0 z-[9200] flex items-center justify-center bg-black/80 p-4 md:p-10"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border border-hairline"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between bg-white px-6 md:px-10 py-5 border-b border-hairline">
          <div className="flex items-center gap-3 font-editorial-mono text-[#737373]">
            <span>{project.category}</span>
            <span aria-hidden="true">/</span>
            <span className="text-black">{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project detail"
            className="flex h-10 w-10 items-center justify-center border border-hairline text-black transition-editorial hover:bg-black hover:text-white"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Full-color high-res visual */}
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#F5F5F5]">
          <ProjectVisual project={project} disableGrayscale />
        </div>

        {/* Editorial details */}
        <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-7 space-y-5">
            <h2 className="font-editorial-display text-[clamp(2rem,4vw,3.5rem)] text-black">
              {project.title}
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#525252]">{project.summary}</p>
          </div>

          <div className="md:col-span-5 flex flex-col justify-between gap-8 border-t md:border-t-0 md:border-l border-hairline pt-6 md:pt-0 md:pl-8">
            <dl className="space-y-4">
              <div className="flex justify-between gap-4 pb-3 border-b border-hairline">
                <dt className="font-editorial-mono text-[#737373]">CLIENT</dt>
                <dd className="text-[15px] text-black text-right">{project.client}</dd>
              </div>
              <div className="flex justify-between gap-4 pb-3 border-b border-hairline">
                <dt className="font-editorial-mono text-[#737373]">LOCATION</dt>
                <dd className="text-[15px] text-black text-right">{project.location}</dd>
              </div>
              <div className="space-y-2 pt-1">
                <dt className="font-editorial-mono text-[#737373]">DELIVERABLES</dt>
                <dd className="text-[15px] text-[#525252]">
                  {project.deliverables.join(' · ')}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateContact('/contact', project.category);
              }}
              className="w-full inline-flex items-center justify-center gap-3 border border-black bg-black text-white px-5 sm:px-6 py-4 text-[14px] sm:text-[15px] font-medium text-center transition-editorial hover:bg-white hover:text-black"
            >
              <span>Inquire About Similar Work</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
