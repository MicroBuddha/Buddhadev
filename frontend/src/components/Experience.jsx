import React, { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';

const Experience = () => {
  const { experience } = portfolioData;
  const [activeTab, setActiveTab] = useState('all');

  const filteredExperience = activeTab === 'all'
    ? experience
    : experience.filter(exp => exp.type === activeTab);

  return (
    <section id="experience" className="py-20 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Experience
            </h2>
            <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Research, Teaching, and Professional Experience
            </p>
          </div>

          {/* Filter Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="bg-slate-900 border border-slate-800 w-full md:w-auto mx-auto grid grid-cols-4 h-auto">
              <TabsTrigger
                value="all"
                className="data-[state=active]:bg-emerald-500 data-[state=active]:text-slate-950 text-slate-400"
              >
                All
              </TabsTrigger>
              <TabsTrigger
                value="research"
                className="data-[state=active]:bg-emerald-500 data-[state=active]:text-slate-950 text-slate-400"
              >
                Research
              </TabsTrigger>
              <TabsTrigger
                value="teaching"
                className="data-[state=active]:bg-emerald-500 data-[state=active]:text-slate-950 text-slate-400"
              >
                Teaching
              </TabsTrigger>
              <TabsTrigger
                value="work"
                className="data-[state=active]:bg-emerald-500 data-[state=active]:text-slate-950 text-slate-400"
              >
                Work
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Experience Timeline */}
          <div className="space-y-6">
            {filteredExperience.map((exp) => (
              <Card key={exp.id} className="bg-slate-900 border-slate-800 p-6 hover:border-emerald-500/50 transition-all">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="p-2 bg-emerald-500/10 rounded-lg flex-shrink-0">
                      {exp.type === 'research' || exp.type === 'teaching' ? (
                        <GraduationCap className="text-emerald-400" size={24} />
                      ) : (
                        <Briefcase className="text-emerald-400" size={24} />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2">{exp.role}</h3>
                      <p className="text-emerald-400 font-medium mb-3">{exp.organization}</p>
                      <div className="flex flex-wrap gap-3 mb-4">
                        <div className="flex items-center text-slate-400 text-sm">
                          <Calendar size={16} className="mr-2" />
                          {exp.duration}
                        </div>
                        <div className="flex items-center text-slate-400 text-sm">
                          <MapPin size={16} className="mr-2" />
                          {exp.location}
                        </div>
                      </div>
                    </div>
                  </div>
                  <Badge
                    className={
                      exp.type === 'research'
                        ? 'bg-blue-500/20 text-blue-400 border-blue-500/50 mt-2 md:mt-0'
                        : exp.type === 'teaching'
                        ? 'bg-purple-500/20 text-purple-400 border-purple-500/50 mt-2 md:mt-0'
                        : 'bg-orange-500/20 text-orange-400 border-orange-500/50 mt-2 md:mt-0'
                    }
                  >
                    {exp.type.charAt(0).toUpperCase() + exp.type.slice(1)}
                  </Badge>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-2 ml-16">
                  {exp.responsibilities.map((resp, index) => (
                    <li key={index} className="text-slate-400 text-sm flex items-start">
                      <span className="text-emerald-400 mr-2 flex-shrink-0">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
