import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, Phone } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%239C92AC%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-emerald-500 rounded-full opacity-10 animate-pulse animation-delay-1000"></div>
        <div className="absolute bottom-32 left-20 w-16 h-16 bg-purple-500 rounded-full opacity-10 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white">
              <span className="block">Manish Singh</span>
              <span className="block text-2xl sm:text-3xl lg:text-4xl text-blue-400 font-medium mt-4">
                AI/ML Engineer & Software Developer
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Passionate about creating intelligent solutions through Machine Learning, Computer Vision, and GenAI. 
              Currently pursuing B.E. in Computer Science with specialization in AI & ML.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={scrollToAbout}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 font-semibold"
            >
              Explore My Work
              <ArrowDown size={20} />
            </button>
            <a 
              href="src/ManishSinghResume.pdf" // Path to your resume in the public folder
              download="ManishSinghResume.pdf" // Suggested filename for download
              className="border-2 border-blue-400 text-blue-400 px-8 py-3 rounded-lg hover:bg-blue-400 hover:text-white transition-all duration-300 transform hover:scale-105 font-semibold"
            >
              Download Resume
            </a>
          </div>

          {/* Contact Links */}
          <div className="flex justify-center space-x-6 pt-8">
            <a href="mailto:manishsinghaj2003@gmail.com" className="text-slate-400 hover:text-blue-400 transition-colors transform hover:scale-110">
              <Mail size={24} />
            </a>
            <a href="tel:+919141409689" className="text-slate-400 hover:text-blue-400 transition-colors transform hover:scale-110">
              <Phone size={24} />
            </a>
            <a href="https://linkedin.com/in/manishsingh2003/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors transform hover:scale-110">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com/manishsinghaj" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors transform hover:scale-110">
              <Github size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-white opacity-60" size={24} />
      </div>
    </section>
  );
};

export default Hero;
