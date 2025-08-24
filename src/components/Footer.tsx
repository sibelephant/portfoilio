import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { personalInfo, contactInfo } from '../data/portfolio';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <footer className="bg-gray-900 dark:bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              {personalInfo.name}
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {personalInfo.title}
            </p>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Creating beautiful and functional digital experiences with modern technologies.
            </p>
            <div className="flex gap-4">
              {Object.entries(contactInfo.social).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-800 rounded-lg text-gray-400 hover:text-white hover:bg-indigo-600 transition-all duration-300 transform hover:scale-110"
                >
                  <span className="capitalize text-sm font-medium">
                    {platform}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-white transition-colors duration-200 hover:translate-x-1 transform"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact</h4>
            <div className="space-y-3">
              <p className="text-gray-400">
                <span className="block text-white font-medium">Email</span>
                {contactInfo.email}
              </p>
              <p className="text-gray-400">
                <span className="block text-white font-medium">Phone</span>
                {contactInfo.phone}
              </p>
              <p className="text-gray-400">
                <span className="block text-white font-medium">Location</span>
                {contactInfo.location}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 flex items-center gap-2 mb-4 md:mb-0">
            © {currentYear} {personalInfo.name}. Made with
            <Heart className="w-4 h-4 text-red-500" />
            using React & TypeScript
          </p>

          <button
            onClick={scrollToTop}
            className="p-3 bg-indigo-600 rounded-lg text-white hover:bg-indigo-700 transition-all duration-300 transform hover:scale-110"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;