
import React from 'react';
import { GraduationCap, Award, Users, Code } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Education",
      description: "Cybersecurity Student pursuing Bachelor's degree"
    },
    {
      icon: Award,
      title: "Certifications",
      description: "Working towards CompTIA Security+ and CEH"
    },
    {
      icon: Users,
      title: "Leadership",
      description: "Active member of Cybersecurity Club"
    },
    {
      icon: Code,
      title: "Development",
      description: "Full-stack development "
    }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gray-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 bg-green-500 mx-auto mb-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-gradient-to-br from-green-500/20 to-blue-500/20 p-8 rounded-2xl border border-green-500/20">
              <h3 className="text-2xl font-bold text-green-400 mb-4">Digital Security Enthusiast</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                As a dedicated cybersecurity student, I'm passionate about understanding and mitigating 
                digital threats. My journey in cybersecurity combines theoretical knowledge with hands-on 
                practical experience in penetration testing, network analysis, and secure coding practices.
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                I believe in the importance of proactive security measures and continuous learning in 
                this ever-evolving field. My goal is to contribute to building a safer digital world 
                through innovative security solutions and ethical hacking practices.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Ethical Hacking', 'Network Security', 'Threat Analysis', 'Risk Assessment','Front-End Developer '].map((skill) => (
                  <span key={skill} className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm border border-green-500/30">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div key={index} className="bg-black/50 p-6 rounded-xl border border-green-500/20 hover:border-green-500/40 transition-all duration-300 group">
                <item.icon className="w-12 h-12 text-green-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h4 className="text-xl font-semibold text-white mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
