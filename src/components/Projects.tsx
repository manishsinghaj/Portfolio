import React, { useState } from 'react';
import { Github, ExternalLink, Code, Database, Brain, Eye, MessageSquare } from 'lucide-react';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      title: "SmartCart (AiML & IoT)",
      subtitle: "Smart solution for a hassle-free shopping experience",
      description: "IoT-enabled smart grocery store solution using RaspberryPi Cam, Machine Learning techniques, and user-friendly UI developed using Streamlit.",
      image: "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Python", "YOLOv11", "PyTorch", "Raspberry Pi", "Streamlit", "Roboflow"],
      category: "aiml",
      features: [
        "Real-time product recognition and classification using custom-trained ML model",
        "Automated cart updates and checkout processes",
        "Secure data storage and retrieval",
        "User-friendly interface for both customers and store owners",
        "Annotated dataset with Roboflow-generated bounding boxes for object detection",
        "Applied YOLOv11 achieving efficient and robust object localization"
      ],
      githubUrl: "https://github.com/manishsinghaj/Smart_Shopping_cart/tree/main",
      liveUrl: "#",
      status: "completed"
    },
    {
      title: "RECAP: Retrieval-Enhanced Chatbot",
      subtitle: "RAG Architecture with AI Personalization",
      description: "Developed a personalized AI chatbot using Retrieval-Augmented Generation (RAG) architecture with ChromaDB for efficient and contextual information retrieval.",
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Python", "LangChain", "ChromaDB", "Streamlit", "Google Gemini API", "BERT"],
      category: "aiml",
      features: [
        "Integrated Google's Gemini API via LangChain for dynamic, multi-turn conversations",
        "Implemented semantic accuracy evaluation using Sentence Transformers (MiniLM)",
        "Built interactive frontend using Streamlit for real-time testing and feedback",
        "Demonstrated expertise in full-stack GenAI development including LLM integration",
        "Advanced prompt engineering and vector database implementation",
        "Context-aware response validation system"
      ],
      githubUrl: "https://github.com/manishsinghaj/RAG_ChatBot",
      liveUrl: "#",
      status: "completed"
    },
    {
      title: "VisionLog: Facial Recognition System",
      subtitle: "Intelligent Attendance Management",
      description: "Developed a face recognition-based attendance system using Python, OpenCV, and scikit-learn with real-time detection capabilities.",
      image: "https://images.pexels.com/photos/5474028/pexels-photo-5474028.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Python", "OpenCV", "Scikit-learn", "Streamlit"],
      category: "computer-vision",
      features: [
        "Captured and preprocessed images from webcam with resizing and grayscale conversion",
        "Built Streamlit app with comprehensive attendance logging functionalities",
        "Implemented real-time face detection and recognition",
        "Automatic attendance logging in CSV format",
        "Robust image preprocessing pipeline",
        "User-friendly interface for attendance management"
      ],
      githubUrl: "https://github.com/manishsinghaj/Real-time-Face-Recognition-and-Attendance-System",
      liveUrl: "#",
      status: "completed"
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects', icon: Code },
    { id: 'aiml', label: 'AI/ML', icon: Brain },
    { id: 'computer-vision', label: 'Computer Vision', icon: Eye },
    { id: 'web', label: 'Web Development', icon: Database },
  ];

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Featured Projects</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A showcase of my technical expertise through innovative AI/ML projects, computer vision systems, and full-stack applications.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  filter === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Icon size={18} />
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex justify-between items-end">
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                      project.status === 'completed' ? 'bg-emerald-500 text-white' : 'bg-yellow-500 text-white'
                    }`}>
                      {project.status === 'completed' ? 'Completed' : 'In Progress'}
                    </div>
                    <div className="flex gap-2">
                      <a 
                        href={project.githubUrl}
                        className="p-2 bg-white/20 backdrop-blur-sm rounded-lg text-white hover:bg-white/30 transition-colors"
                      >
                        <Github size={18} />
                      </a>
                      <a 
                        href={project.liveUrl}
                        className="p-2 bg-white/20 backdrop-blur-sm rounded-lg text-white hover:bg-white/30 transition-colors"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2">{project.title}</h3>
                <p className="text-blue-600 font-medium mb-3">{project.subtitle}</p>
                <p className="text-slate-600 mb-4 leading-relaxed">{project.description}</p>

                {/* Technologies */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-slate-800 mb-2">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-800 mb-2">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.slice(0, 3).map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-slate-600 text-sm flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Projects */}
        <div className="text-center mt-12">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
            View More Projects on GitHub
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;