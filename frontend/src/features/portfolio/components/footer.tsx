'use client';

import { Github, Linkedin, Twitter, ExternalLink } from 'lucide-react';

// Temporary mock data
const mockSettings = {
  footerText: '© 2025 Jhon Mark Carizon. All rights reserved.',
  githubUrl: 'https://github.com/jcarizon',
  linkedinUrl: null,
  twitterUrl: null,
  portfolioUrl: 'https://jmcarizon.vercel.app/',
};

export function Footer() {
  const socialLinks = [
    { url: mockSettings.githubUrl, icon: Github, label: 'GitHub' },
    { url: mockSettings.linkedinUrl, icon: Linkedin, label: 'LinkedIn' },
    { url: mockSettings.twitterUrl, icon: Twitter, label: 'Twitter' },
    { url: mockSettings.portfolioUrl, icon: ExternalLink, label: 'Portfolio' },
  ].filter((link) => link.url);

  return (
    <footer className="bg-neutral-900 text-white py-12">
      <div className="container mx-auto px-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <p className="text-neutral-400 text-sm">{mockSettings.footerText}</p>

          {/* Social Links */}
          {socialLinks.length > 0 && (
            <div className="flex items-center gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-700 transition-all"
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Admin Link */}
        <div className="mt-8 pt-6 border-t border-neutral-800 text-center">
          <a
            href="/admin"
            className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors"
          >
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
}
