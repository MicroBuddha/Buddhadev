import React, { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { BookOpen, Code, FileText, Calendar } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';

const Publications = () => {
  const { publications } = portfolioData;
  const [selectedYear, setSelectedYear] = useState('all');

  const years = ['all', ...new Set(publications.map(pub => pub.year))];

  const filteredPublications = selectedYear === 'all'
    ? publications
    : publications.filter(pub => pub.year === selectedYear);

  return (
    <section id="publications" className="py-20 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Publications
            </h2>
            <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Research contributions in Computer Vision for Healthcare and Medical Imaging
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {years.map((year) => (
              <Button
                key={year}
                onClick={() => setSelectedYear(year)}
                variant={selectedYear === year ? 'default' : 'outline'}
                className={
                  selectedYear === year
                    ? 'bg-emerald-500 hover:bg-emerald-600 text-slate-950'
                    : 'border-slate-700 text-slate-300 hover:bg-slate-800'
                }
              >
                {year === 'all' ? 'All Years' : year}
              </Button>
            ))}
          </div>

          {/* Publications List */}
          <div className="space-y-6">
            {filteredPublications.map((pub) => (
              <Card key={pub.id} className="bg-slate-900 border-slate-800 p-6 hover:border-emerald-500/50 transition-all">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex items-start space-x-3 flex-1">
                    <BookOpen className="text-emerald-400 mt-1 flex-shrink-0" size={24} />
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2 leading-snug">
                        {pub.title}
                      </h3>
                      <p className="text-slate-400 text-sm mb-3">{pub.authors}</p>
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/50">
                          <Calendar size={14} className="mr-1" />
                          {pub.year}
                        </Badge>
                        <Badge variant="outline" className="border-slate-700 text-slate-300">
                          {pub.type}
                        </Badge>
                      </div>
                      <p className="text-slate-500 text-sm italic">{pub.venue}</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 mt-4">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10"
                    onClick={() => window.open(pub.paperLink, '_blank')}
                  >
                    <FileText size={16} className="mr-2" />
                    Paper
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-slate-700 text-slate-300 hover:bg-slate-800"
                    onClick={() => window.open(pub.codeLink, '_blank')}
                  >
                    <Code size={16} className="mr-2" />
                    Code
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {filteredPublications.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-400 text-lg">No publications found for this filter.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Publications;
