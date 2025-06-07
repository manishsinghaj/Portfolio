import React from 'react';
import { Code, Database, Brain, Palette, Globe, Users } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: [
        { name: "Python", level: 90 },
        { name: "C++", level: 85 },
        { name: "C", level: 80 },
        { name: "JavaScript", level: 75 },
        { name: "SQL", level: 70 }
      ]
    },
    {
      title: "AI/ML & Data Science",
      icon: Brain,
      skills: [
        { name: "PyTorch", level: 88 },
        { name: "TensorFlow", level: 82 },
        { name: "Scikit-learn", level: 90 },
        { name: "NumPy", level: 92 },
        { name: "Pandas", level: 90 }
      ]
    },
    {
      title: "Computer Vision",
      icon: Globe,
      skills: [
        { name: "OpenCV", level: 85 },
        { name: "YOLO", level: 80 },
        { name: "Image Processing", level: 85 },
        { name: "Object Detection", level: 82 },
        { name: "Medical Imaging", level: 75 }
      ]
    },
    {
      title: "Development Tools",
      icon: Database,
      skills: [
        { name: "Git & GitHub", level: 88 },
        { name: "Docker", level: 75 },
        { name: "Streamlit", level: 85 },
        { name: "FastAPI", level: 70 },
        { name: "Linux", level: 80 }
      ]
    },
    {
      title: "Design & Creativity",
      icon: Palette,
      skills: [
        { name: "Adobe Photoshop", level: 85 },
        { name: "Figma", level: 80 },
        { name: "Canva", level: 90 },
        { name: "UI/UX Design", level: 75 },
        { name: "Graphic Design", level: 82 }
      ]
    },
    {
      title: "Soft Skills",
      icon: Users,
      skills: [
        { name: "Public Speaking", level: 90 },
        { name: "Team Leadership", level: 85 },
        { name: "Project Management", level: 80 },
        { name: "Problem Solving", level: 92 },
        { name: "Communication", level: 88 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Skills & Expertise</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A comprehensive overview of my technical skills, tools, and soft skills developed through academic projects, internships, and personal learning.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Icon className="text-blue-600" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-700 font-medium">{skill.name}</span>
                        <span className="text-slate-500 text-sm">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Key Highlights */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">Technical Highlights</h3>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">5+</div>
              <div className="text-slate-600">AI/ML Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">3+</div>
              <div className="text-slate-600">Years of Programming</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">10+</div>
              <div className="text-slate-600">Technologies Mastered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;