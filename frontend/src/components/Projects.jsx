import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Code, ExternalLink } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Research Projects
            </h2>
            <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Deep learning applications in medical imaging and healthcare diagnostics
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="bg-slate-950 border-slate-800 p-6 hover:border-emerald-500/50 transition-all flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-white flex-1">{project.title}</h3>
                  <Code className="text-emerald-400 flex-shrink-0 ml-3" size={24} />
                </div>

                <p className="text-slate-400 mb-6 leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Status & Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/50">
                    {project.status}
                  </Badge>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10"
                    onClick={() => window.open(project.codeLink, '_blank')}
                  >
                    <ExternalLink size={16} className="mr-2" />
                    View Code
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
