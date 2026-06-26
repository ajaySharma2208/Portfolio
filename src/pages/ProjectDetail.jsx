import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaChevronLeft } from 'react-icons/fa';

const ProjectDetail = () => {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('portfolio_custom_projects');
      if (stored) {
        const customProjects = JSON.parse(stored);
        const found = customProjects.find((p) => p.id === projectId);
        if (found) {
          setProject(found);
        }
      }
    } catch (err) {
      console.error('Failed to load project details', err);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-slate-400 font-mono text-sm">
        Loading project details...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-md mx-auto my-20 text-center p-8 rounded-2xl bg-card-dark border border-white/5 space-y-6">
        <h2 className="text-2xl font-bold text-red-400">Project Not Found</h2>
        <p className="text-slate-400 text-sm">
          The project detail page you are looking for could not be found. It may have been deleted or the link is incorrect.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-glow hover:shadow-cyan-500/15 text-sm uppercase tracking-wider"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <section className="py-8 bg-bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm font-semibold mb-8"
        >
          <FaChevronLeft size={12} />
          Back to Portfolio
        </Link>

        {/* Hero Section */}
        <div className="mb-12">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
            {project.category}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-200 mt-2">
            {project.title}
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mt-4 rounded-full"></div>
        </div>

        {/* Main Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Description, Tech, Features */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* Overview */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-200 border-b border-white/5 pb-2">
                Project Overview
              </h2>
              <p className="text-slate-400 leading-relaxed text-base whitespace-pre-line">
                {project.fullOverview}
              </p>
            </div>

            {/* Key Features */}
            {project.features && project.features.length > 0 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-slate-200 border-b border-white/5 pb-2">
                  Key Features & Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.features.map((feat, idx) => (
                    <div key={idx} className="p-5 rounded-xl bg-card-dark border border-white/5">
                      <h3 className="font-bold text-cyan-400 text-base mb-2">
                        {feat.title}
                      </h3>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack Details */}
            {project.techStack && project.techStack.length > 0 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-slate-200 border-b border-white/5 pb-2">
                  Technical Architecture
                </h2>
                <div className="space-y-4">
                  {project.techStack.map((tech, idx) => (
                    <div key={idx} className="flex gap-4 items-start p-4 rounded-xl bg-card-dark/40 border border-white/5">
                      <span className="px-2 py-1 rounded bg-slate-900 border border-white/5 text-cyan-400 font-mono text-xs mt-0.5 whitespace-nowrap">
                        {tech.name}
                      </span>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                        {tech.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Block: Screenshots & Links */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Screenshot Card */}
            <div className="rounded-2xl bg-card-dark border border-white/5 overflow-hidden shadow-2xl p-4 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                Application Image
              </h3>
              
              <div className="relative aspect-video rounded-lg overflow-hidden bg-slate-900 border border-white/5">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Action Card */}
            <div className="p-6 rounded-2xl bg-card-dark border border-white/5 space-y-4 shadow-xl">
              <h3 className="font-bold text-slate-200 text-base">
                Links & Coordinates
              </h3>
              
              <div className="flex flex-col gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-950 border border-white/10 hover:border-cyan-400/30 text-white font-bold py-3 px-6 rounded-xl transition-all"
                  >
                    <FaGithub size={18} />
                    View GitHub Source
                  </a>
                )}
                
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-glow hover:shadow-cyan-500/15 cursor-pointer"
                  >
                    <FaExternalLinkAlt size={16} />
                    Launch Live Demo
                  </a>
                ) : (
                  <button
                    onClick={() => alert("Note: Hosting package ready for deployment. Request credentials if required!")}
                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-glow hover:shadow-cyan-500/15 cursor-pointer"
                  >
                    <FaExternalLinkAlt size={16} />
                    Launch Live Demo
                  </button>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ProjectDetail;
