'use client';

import { useEffect, useRef, useState } from 'react';
import { Building2, MapPin, Calendar } from 'lucide-react';
import { cn, formatDateRange } from '@/shared/lib/utils';
import type { Experience } from '@/shared/types';

// Temporary mock data
const mockExperiences: Experience[] = [
  {
    id: '1',
    jobTitle: 'Mobile Developer',
    company: 'LeadAi',
    location: 'Remote',
    startDate: '2025-09-01',
    endDate: null,
    description: 'Solo mobile developer with full ownership of the app, from planning to structure to publishing. Building AI-powered mobile solutions using React Native and Redux Toolkit.',
    order: 0,
    isVisible: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: '2',
    jobTitle: 'Software Engineer',
    company: 'Cody Web Development',
    location: 'Cebu City',
    startDate: '2022-03-01',
    endDate: '2025-09-01',
    description: 'Led frontend development for large-scale ERP and HRIS systems. Supervised junior developers and reviewed PRs to ensure clean code standards. Authored functional specs and design documentation for client features.',
    order: 1,
    isVisible: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: '3',
    jobTitle: 'Web Developer',
    company: 'Glophics',
    location: 'Cebu City',
    startDate: '2019-02-01',
    endDate: '2022-03-01',
    description: 'Developed and maintained an in-house inventory and sales system tailored to business needs. Implemented frontend and backend features using PHP, Laravel, and Vue.js for seamless user experience.',
    order: 2,
    isVisible: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: '4',
    jobTitle: 'Web Developer',
    company: 'Proweaver',
    location: 'Cebu City',
    startDate: '2017-03-01',
    endDate: '2019-02-01',
    description: 'Developed and maintained personal, blog, and informational websites for various clients. Converted Figma/PSD designs into responsive WordPress themes and templates.',
    order: 3,
    isVisible: true,
    createdAt: '',
    updatedAt: '',
  },
];

export function ExperienceSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const visibleExperiences = mockExperiences.filter((e) => e.isVisible);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section bg-neutral-50"
    >
      <div className="container mx-auto px-5 max-w-4xl">
        <h2 className="section-title">Work Experience</h2>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-400 via-accent-400 to-primary-200 hidden md:block" />

          {visibleExperiences
            .sort((a, b) => a.order - b.order)
            .map((experience, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={experience.id}
                  className={cn(
                    'relative mb-8 last:mb-0',
                    'md:w-[calc(50%-2rem)]',
                    isEven ? 'md:ml-auto md:pl-8' : 'md:mr-auto md:pr-8',
                    'transition-all duration-700',
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  )}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Timeline Dot */}
                  <div
                    className={cn(
                      'hidden md:block absolute top-6 w-4 h-4 rounded-full',
                      'bg-white border-4 border-primary-500',
                      isEven ? '-left-[2.5rem]' : '-right-[2.5rem]'
                    )}
                  />

                  <article className="card p-6 relative">
                    {/* Current Job Badge */}
                    {!experience.endDate && (
                      <span className="absolute -top-3 right-4 px-3 py-1 text-xs font-bold bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-full">
                        Current
                      </span>
                    )}

                    <h3 className="text-xl font-bold text-primary-600 mb-1">
                      {experience.jobTitle}
                    </h3>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Building2 className="w-4 h-4" />
                        {experience.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {experience.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDateRange(experience.startDate, experience.endDate)}
                      </span>
                    </div>

                    <p className="text-neutral-600 leading-relaxed">
                      {experience.description}
                    </p>
                  </article>
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
