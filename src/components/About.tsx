import React from 'react';
import { GraduationCap, MapPin, Languages } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">About Me</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A dedicated AI/ML Engineer with a passion for building intelligent systems and solving complex problems through innovative technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Professional Story */}
          <div className="space-y-6">
            <div className="prose prose-lg text-slate-700">
              {/* Add Image Here */}
              <div className="mb-4">
                <img
                  src= "/img.jpg"
                  alt="Manish Singh"
                  className="rounded-lg shadow-md max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto"
                />
              </div>
              <p>
                I'm Manish Singh, a passionate AI/ML Engineer and Software Developer currently pursuing my Bachelor of Engineering in Computer Science and Engineering with specialization in Artificial Intelligence and Machine Learning at Vidyavardhaka College of Engineering, Mysore.
              </p>
              
              <p>
                My journey in technology has been driven by curiosity and a desire to create meaningful impact through intelligent solutions. I have hands-on experience in developing GenAI models for medical research, building computer vision systems, and creating full-stack applications that solve real-world problems.
              </p>
              
              <p>
                Through my internship at L&T Technology Services (LTTS), I've contributed to cutting-edge AI agents for medical image analysis, working with MRI/CT scan data to support automated report generation. I believe in the power of AI to transform industries and improve lives.
              </p>
            </div>
          </div>

          {/* Right Column - Key Information */}
          <div className="space-y-8">
            {/* Education */}
            <div className="bg-slate-50 p-6 rounded-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <GraduationCap className="text-blue-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Education</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-slate-800">B.E. in Computer Science and Engineering (AI&ML)</h4>
                  <p className="text-slate-600">Vidyavardhaka College of Engineering, Mysore</p>
                  <p className="text-slate-500">2021 - 2025 • CGPA: 8.51</p>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">Pre-University (PCMCs)</h4>
                  <p className="text-slate-600">Learners Pre-University College, Mysore</p>
                  <p className="text-slate-500">2019 - 2021 • 85%</p>
                </div>
              </div>
            </div>

            {/* Location & Languages */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <MapPin className="text-emerald-600" size={20} />
                  </div>
                  <h3 className="font-semibold text-slate-800">Location</h3>
                </div>
                <p className="text-slate-600">Bangalore, Karnataka, India</p>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Languages className="text-purple-600" size={20} />
                  </div>
                  <h3 className="font-semibold text-slate-800">Languages</h3>
                </div>
                <p className="text-slate-600">English, Hindi, Kannada</p>
              </div>
            </div>

            {/* Interests */}
            <div className="bg-slate-50 p-6 rounded-xl">
              <h3 className="font-semibold text-slate-800 mb-3">Interests & Hobbies</h3>
              <div className="flex flex-wrap gap-2">
                {['Dancing', 'Football', 'Public Speaking', 'Backpacking Travel'].map((interest) => (
                  <span key={interest} className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm border border-slate-200">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
