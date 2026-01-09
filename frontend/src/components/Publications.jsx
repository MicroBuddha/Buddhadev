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
    <section id="publications" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Publications
            </h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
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
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-100'
                }
              >
                {year === 'all' ? 'All Years' : year}
              </Button>
            ))}
          </div>

          {/* Publications List */}
          <div className="space-y-6">
            {filteredPublications.map((pub) => (
              <Card key={pub.id} className="bg-white border-gray-200 p-6 hover:border-emerald-400 hover:shadow-lg transition-all">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex items-start space-x-3 flex-1">
                    <BookOpen className="text-emerald-600 mt-1 flex-shrink-0" size={24} />
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 leading-snug">
                        {pub.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">{pub.authors}</p>
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <Badge className="bg-emerald-100 text-emerald-700 border-emerald-300">
                          <Calendar size={14} className="mr-1" />
                          {pub.year}
                        </Badge>
                        <Badge variant="outline" className="border-gray-300 text-gray-700">
                          {pub.type}
                        </Badge>
                      </div>
                      <p className="text-gray-500 text-sm italic">{pub.venue}</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 mt-4">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-emerald-400 text-emerald-600 hover:bg-emerald-50"
                    onClick={() => window.open(pub.paperLink, '_blank')}
                  >
                    <FileText size={16} className="mr-2" />
                    Paper
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-gray-300 text-gray-700 hover:bg-gray-100"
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
              <p className="text-gray-500 text-lg">No publications found for this filter.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Publications;
