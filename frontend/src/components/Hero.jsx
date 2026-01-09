import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowDown } from 'lucide-react';
import { portfolioData } from '../mock/portfolioData';

const Hero = () => {
  const { personalInfo, researchInterests } = portfolioData;

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-teal-50 pt-20">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Greeting */}
          <div className="mb-6 animate-fade-in">
            <Badge variant="outline" className="text-emerald-600 border-emerald-400 bg-emerald-50 px-4 py-1">
              Welcome to my portfolio
            </Badge>
          </div>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-gray-900">{personalInfo.name}</span>
          </h1>

          {/* Title */}
          <p className="text-2xl md:text-3xl text-gray-700 mb-6 font-medium">
            {personalInfo.title}
          </p>

          {/* Institution */}
          <p className="text-lg md:text-xl text-emerald-600 mb-8 font-semibold">
            {personalInfo.institution}
          </p>

          {/* Bio */}
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            {personalInfo.bio}
          </p>

          {/* Research Interests */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {researchInterests.map((interest, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-white border border-gray-300 text-gray-700 hover:bg-emerald-50 hover:border-emerald-400 hover:text-emerald-700 transition-colors px-4 py-2 text-sm"
              >
                {interest}
              </Badge>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              onClick={() => scrollToSection('publications')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-6 text-lg shadow-md hover:shadow-lg transition-all"
            >
              View Publications
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('contact')}
              className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-6 text-lg"
            >
              Get in Touch
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center animate-bounce">
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-400 hover:text-emerald-600 transition-colors"
            >
              <ArrowDown size={32} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
