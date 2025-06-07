import React from 'react';
import { Trophy, Award, Users, Calendar, MapPin } from 'lucide-react';

const Awards: React.FC = () => {
  const achievements = [
    {
      title: "Best Delegate Award",
      organization: "IIMUN Mysore Chapter",
      date: "2024",
      description: "Recognized for outstanding diplomatic skills, leadership, and contribution to Model United Nations debate and discussion",
      type: "award",
      icon: Trophy,
      skills: ["Public Speaking", "Diplomacy", "Leadership", "International Relations"]
    },
    {
      title: "Master of Ceremonies",
      organization: "VVCE Vidyuth 2023 & 2024",
      date: "2023 - 2024",
      description: "MC of the annual college festival of Vidyavardhaka College of Engineering for two consecutive years, managing large-scale events",
      type: "leadership",
      icon: Users,
      skills: ["Event Management", "Public Speaking", "Leadership", "Stage Presence"]
    },
    {
      title: "Cultural Event MC for NAAC Team",
      organization: "Vidyavardhaka College of Engineering",
      date: "2024",
      description: "Master of ceremonies for the cultural event presented to the NAAC (National Assessment and Accreditation Council) team",
      type: "leadership",
      icon: Award,
      skills: ["Public Speaking", "Event Coordination", "Professional Presentation"]
    },
    {
      title: "NSS-G20 Summit Coordinator",
      organization: "NSS-VVCE",
      date: "2023",
      description: "Coordinated activities and initiatives related to the G20 Summit through the National Service Scheme",
      type: "leadership",
      icon: Users,
      skills: ["Event Coordination", "Team Management", "Government Relations"]
    },
    {
      title: "Blood Donation Drive Volunteer",
      organization: "NSS-VVCE, Mysore",
      date: "2023",
      description: "Volunteered in the blood donation drive hosted by NSS-VVCE to support blood banks and assist those in need",
      type: "service",
      icon: Award,
      skills: ["Community Service", "Healthcare Support", "Volunteer Management"]
    },
    {
      title: "World Environment Day Drive",
      organization: "NSS-VVCE, Mysore",
      date: "2023",
      description: "Participated in environmental conservation activities and awareness campaigns organized by NSS for World Environment Day",
      type: "service",
      icon: Award,
      skills: ["Environmental Awareness", "Community Engagement", "Social Responsibility"]
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'award': return 'bg-yellow-100 text-yellow-800';
      case 'leadership': return 'bg-blue-100 text-blue-800';
      case 'service': return 'bg-emerald-100 text-emerald-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'award': return 'Award';
      case 'leadership': return 'Leadership';
      case 'service': return 'Community Service';
      default: return 'Achievement';
    }
  };

  return (
    <section id="awards" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Awards & Achievements</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Recognition for leadership, academic excellence, community service, and contributions to various initiatives throughout my academic journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-yellow-100 rounded-lg">
                      <Icon className="text-yellow-600" size={24} />
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(achievement.type)}`}>
                      {getTypeLabel(achievement.type)}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500">
                    <Calendar size={16} />
                    <span className="text-sm">{achievement.date}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2">{achievement.title}</h3>
                
                <div className="flex items-center gap-1 mb-3 text-blue-600">
                  <MapPin size={16} />
                  <span className="font-semibold">{achievement.organization}</span>
                </div>

                <p className="text-slate-600 mb-4 leading-relaxed">{achievement.description}</p>

                <div>
                  <h4 className="text-sm font-semibold text-slate-800 mb-2">Skills Demonstrated:</h4>
                  <div className="flex flex-wrap gap-2">
                    {achievement.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">Achievement Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-yellow-600 mb-2">1</div>
              <div className="text-slate-600">Best Delegate Award</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">2</div>
              <div className="text-slate-600">Years as MC</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">3</div>
              <div className="text-slate-600">Community Services</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">5+</div>
              <div className="text-slate-600">Leadership Roles</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;