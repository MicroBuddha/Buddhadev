import React, { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Code, ExternalLink, Microscope, FlaskConical } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';

const Projects = () => {
  const { projects, biologicalProjects } = portfolioData;
  const [activeTab, setActiveTab] = useState('computational');

  const displayProjects = activeTab === 'computational' ? projects : biologicalProjects;

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Research Projects
            </h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Computational and Biological research projects spanning healthcare AI and life sciences
            </p>
          </div>

          {/* Project Type Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="bg-gray-100 border border-gray-200 w-full md:w-auto mx-auto grid grid-cols-2 h-auto">
              <TabsTrigger
                value="computational"
                className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white text-gray-700 flex items-center gap-2"
              >
                <Code size={18} />
                Computational Projects
              </TabsTrigger>
              <TabsTrigger
                value="biological"
                className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white text-gray-700 flex items-center gap-2"
              >
                <Microscope size={18} />
                Biological Projects
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {displayProjects.map((project) => (
              <Card key={project.id} className="bg-white border-gray-200 p-6 hover:border-emerald-400 hover:shadow-lg transition-all flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 flex-1">{project.title}</h3>
                  {activeTab === 'computational' ? (
                    <Code className="text-emerald-600 flex-shrink-0 ml-3" size={24} />
                  ) : (
                    <FlaskConical className="text-emerald-600 flex-shrink-0 ml-3" size={24} />
                  )}
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-gray-100 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Status & Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <Badge className="bg-emerald-100 text-emerald-700 border-emerald-300">
                    {project.status || project.duration}
                  </Badge>
                  {activeTab === 'computational' && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                      onClick={() => window.open(project.codeLink, '_blank')}
                    >
                      <ExternalLink size={16} className="mr-2" />
                      View Code
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>

          {/* Info Note for Biological Projects */}
          {activeTab === 'biological' && (
            <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <Microscope className="text-blue-600 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h4 className="text-blue-900 font-semibold mb-2">Biological Research Projects</h4>
                  <p className="text-blue-700 text-sm">
                    These projects represent wet lab research conducted during M.Sc and M.Tech programs, 
                    involving hands-on experimental work in microbiology, proteomics, and bioinformatics. 
                    Please update the project titles and descriptions with your actual research work.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
