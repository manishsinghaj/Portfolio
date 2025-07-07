import React from 'react';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: "Associate Threat Analyst",
      company: "Barracuda Networks",
      period: "Present",
      location: "Bangaloe (Hybrid)",
      description: "Specialized in threat analysis to provide cybersecurity",
      achievements: [
        "Developed models for leveraging the power of DeepLearning Models to provide Cybersecurity",
        "Working with the MLOps Team to orchestrate the ML development lifecycle",
        "Analysing various challenges throughout the full ML lifecycle",
        "Facilitating effective cross-team collaboration and maintained comprehensive code documentation"
      ],
      type: "Fulltime",
      current: false
    },
    {
      title: "AI/ML Intern",
      company: "L&T Technology Services (LTTS)",
      period: "2024",
      location: "Remote",
      description: "Specialized in Medical Image Analysis and GenAI model development",
      achievements: [
        "Developed GenAI models for medical research and contributed to AI agents for MRI/CT scan analysis",
        "Supported automated report generation for medical imaging systems",
        "Applied AI/ML to Medtech challenges throughout the full ML lifecycle",
        "Facilitated effective cross-team collaboration and maintained comprehensive code documentation"
      ],
      type: "internship",
      current: false
    },
    {
      title: "Graphic Designer",
      company: "Doodle Health",
      period: "Apr 2023 - June 2024",
      location: "Remote",
      description: "Led visual design initiatives and collaborated with cross-functional teams",
      achievements: [
        "Collaborated with cross-functional teams to ensure designs met business objectives",
        "Utilized Adobe Photoshop, Figma, and Canva to create high-quality visuals",
        "Developed brand-consistent design solutions for healthcare industry",
        "Managed multiple design projects simultaneously while maintaining quality standards"
      ],
      type: "internship",
      current: false
    }
  ];

  return (
    <section id="experience" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Professional Experience</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            My journey in technology through internships and professional roles, building expertise in AI/ML and software development.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-blue-200"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10"></div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                        exp.type === 'internship' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {exp.type === 'internship' ? 'Internship' : 'Full-time'}
                      </div>
                      {exp.current && (
                        <div className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">
                          Current
                        </div>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-slate-800 mb-2">{exp.title}</h3>
                    <h4 className="text-lg font-semibold text-blue-600 mb-3">{exp.company}</h4>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4 text-slate-600">
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span className="text-sm">{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        <span className="text-sm">{exp.location}</span>
                      </div>
                    </div>

                    <p className="text-slate-700 mb-4">{exp.description}</p>

                    <div className="space-y-2">
                      <h5 className="font-semibold text-slate-800">Key Achievements:</h5>
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="text-slate-600 text-sm flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Spacer for the other half */}
                <div className="hidden md:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
