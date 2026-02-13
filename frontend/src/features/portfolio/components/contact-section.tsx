'use client';

import { useEffect, useRef, useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

// Temporary mock data
const mockContact = {
  heading: 'Get In Touch',
  description:
    "I'm always open to discussing new opportunities, interesting projects, or potential collaborations.",
  email: 'jhonmarkcarizon@gmail.com',
  buttonText: 'Send me an email',
};

export function ContactSection() {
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

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section bg-white"
    >
      <div className="container mx-auto px-5 max-w-2xl text-center">
        <h2
          className={cn(
            'section-title',
            'transition-all duration-700',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
        >
          {mockContact.heading}
        </h2>

        <p
          className={cn(
            'text-lg text-neutral-600 mb-8',
            'transition-all duration-700 delay-100',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
        >
          {mockContact.description}
        </p>

        <div
          className={cn(
            'flex flex-col sm:flex-row items-center justify-center gap-4',
            'transition-all duration-700 delay-200',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
        >
          <a
            href={`mailto:${mockContact.email}`}
            className="btn btn-primary gap-2 text-lg px-8 py-4"
          >
            <Mail className="w-5 h-5" />
            {mockContact.buttonText}
          </a>
        </div>

        {/* Decorative Element */}
        <div
          className={cn(
            'mt-12 flex items-center justify-center gap-4 text-neutral-400',
            'transition-all duration-700 delay-300',
            isVisible ? 'opacity-100' : 'opacity-0'
          )}
        >
          <div className="h-px w-12 bg-neutral-200" />
          <Send className="w-5 h-5" />
          <div className="h-px w-12 bg-neutral-200" />
        </div>
      </div>
    </section>
  );
}
