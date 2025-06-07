import React from 'react';
import { Award, ExternalLink, Calendar } from 'lucide-react';

const Certifications: React.FC = () => {
  const certifications = [
    {
      title: "Introduction to Practical Deep Learning",
      issuer: "Intel",
      platform: "Coursera",
      date: "2024",
      description: "Comprehensive course covering deep learning fundamentals and practical applications",
      credentialId: "CERT-2024-001",
      skills: ["Deep Learning", "Neural Networks", "TensorFlow", "Computer Vision"]
    },
    {
      title: "Fundamentals of UI/UX Design",
      issuer: "Microsoft",
      platform: "Coursera",
      date: "2024",
      description: "Design principles, user research, prototyping, and user experience optimization",
      credentialId: "CERT-2024-002",
      skills: ["UI/UX Design", "Figma", "User Research", "Prototyping"]
    },
    {
      title: "Introduction to DevOps",
      issuer: "IBM",
      platform: "Coursera",
      date: "2024",
      description: "DevOps practices, CI/CD pipelines, containerization, and deployment strategies",
      credentialId: "CERT-2024-003",
      skills: ["DevOps", "Docker", "CI/CD", "Linux"]
    },
    {
      title: "Engineering Psychology",
      issuer: "IIT Guwahati",
      platform: "NPTEL",
      date: "2023",
      description: "Human factors in engineering design and cognitive psychology applications",
      credentialId: "NPTEL-2023-001",
      skills: ["Psychology", "Human Factors", "Engineering Design"]
    },
    {
      title: "Google Cloud Career Readiness Program",
      issuer: "Google Cloud",
      platform: "GCP",
      date: "2023",
      description: "Cloud computing fundamentals and Google Cloud Platform services",
      credentialId: "GCP-2023-001",
      skills: ["Cloud Computing", "Google Cloud", "Infrastructure"]
    },
    {
      title: "Object-Oriented Programming in Java",
      issuer: "Great Learning",
      platform: "Great Learning",
      date: "2023",
      description: "Advanced Java programming concepts and object-oriented design patterns",
      credentialId: "GL-2023-001",
      skills: ["Java", "OOP", "Design Patterns"]
    },
    {
      title: "No-Code Responsive Website with Webflow",
      issuer: "Coursera",
      platform: "Coursera",
      date: "2023",
      description: "Creating responsive websites using Webflow without traditional coding",
      credentialId: "COURSERA-2023-001",
      skills: ["Webflow", "No-Code", "Web Design"]
    },
    {
      title: "Thinking Critically",
      issuer: "Harappa",
      platform: "Harappa Education",
      date: "2022",
      description: "Critical thinking skills, analytical reasoning, and decision-making frameworks",
      credentialId: "HARAPPA-2022-001",
      skills: ["Critical Thinking", "Problem Solving", "Decision Making"]
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Certifications</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Continuous learning through industry-recognized certifications from leading technology companies and educational institutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]">
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Award className="text-blue-600" size={20} />
                </div>
                <button className="text-slate-400 hover:text-blue-600 transition-colors">
                  <ExternalLink size={18} />
                </button>
              </div>

              <h3 className="text-lg font-bold text-slate-800 mb-2 leading-tight">{cert.title}</h3>
              
              <div className="flex items-center gap-2 mb-3">
                <span className="text-blue-600 font-semibold">{cert.issuer}</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-600">{cert.platform}</span>
              </div>

              <div className="flex items-center gap-1 mb-3 text-slate-500">
                <Calendar size={14} />
                <span className="text-sm">{cert.date}</span>
              </div>

              <p className="text-slate-600 text-sm mb-4 leading-relaxed">{cert.description}</p>

              <div className="mb-4">
                <div className="flex flex-wrap gap-1">
                  {cert.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-xs text-slate-400 font-mono">
                ID: {cert.credentialId}
              </div>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-16 bg-slate-50 rounded-xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">{certifications.length}</div>
              <div className="text-slate-600">Total Certifications</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">5</div>
              <div className="text-slate-600">Industry Partners</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">4</div>
              <div className="text-slate-600">Platforms</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">2024</div>
              <div className="text-slate-600">Latest Certification</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;