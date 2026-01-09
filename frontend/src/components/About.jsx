import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { GraduationCap, Award, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';

const About = () => {
  const { education, awards, personalInfo } = portfolioData;

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              About Me
            </h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card className="bg-white border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4">
                <Mail className="text-emerald-600 mt-1" size={24} />
                <div>
                  <h3 className="text-gray-900 font-semibold mb-2">Email</h3>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-gray-600 hover:text-emerald-600 transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
            </Card>

            <Card className="bg-white border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4">
                <MapPin className="text-emerald-600 mt-1" size={24} />
                <div>
                  <h3 className="text-gray-900 font-semibold mb-2">Location</h3>
                  <p className="text-gray-600">{personalInfo.address}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Education */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <GraduationCap className="text-emerald-600 mr-3" size={28} />
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="bg-white border-gray-200 p-6 hover:border-emerald-400 hover:shadow-lg transition-all">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <h4 className="text-xl font-semibold text-gray-900">{edu.degree}</h4>
                    <Badge className="bg-emerald-100 text-emerald-700 border-emerald-300 w-fit mt-2 md:mt-0">
                      GPA: {edu.gpa}
                    </Badge>
                  </div>
                  <p className="text-emerald-600 font-medium mb-2">{edu.institution}</p>
                  <div className="flex flex-col sm:flex-row sm:items-center text-gray-600 text-sm">
                    <span>{edu.location}</span>
                    <span className="hidden sm:inline mx-2">•</span>
                    <span>{edu.duration}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Honors & Awards */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Award className="text-emerald-600 mr-3" size={28} />
              Honors & Awards
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {awards.map((award) => (
                <Card key={award.id} className="bg-white border-gray-200 p-6 hover:border-emerald-400 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-semibold text-gray-900 flex-1">{award.title}</h4>
                    <Badge variant="outline" className="text-emerald-600 border-emerald-400 bg-emerald-50 ml-3">
                      {award.year}
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm">{award.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
