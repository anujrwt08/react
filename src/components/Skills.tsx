import React, { useState, useEffect, useRef } from 'react';
import { Shield, Terminal, Network, Bug, Lock, Database, Computer } from 'lucide-react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const skills = [
    { name: 'Front-End', level: 80, icon: Computer },
    { name: 'Penetration Testing', level: 60, icon: Bug },
    { name: 'Network Security', level: 90, icon: Network },
    { name: 'Incident Response', level: 75, icon: Shield },
    { name: 'Linux/Unix', level: 88, icon: Terminal },
    { name: 'Cryptography', level: 60, icon: Lock },
    { name: 'Security Auditing', level: 70, icon: Database }
  ];

                         //gonna change this FS// 

  const technologies = [
    'Kali Linux', 'Wireshark', 'Metasploit', 'Nmap', 'Burp Suite','Tailwind Css','React','Osint',
    'Python', 'JavaScript', 'SQL', 'PowerShell', 'Bash',
    'OWASP', 'NIST Framework', 'ISO 27001', 'GDPR', 'SOX'
  ];

  const certifications = [
    { name: 'CompTIA Security+', status: 'In Progress', color: 'yellow', provider: 'CompTIA' },
    { name: 'Certified Ethical Hacker (CEH)', status: 'Planned', color: 'blue', provider: 'EC-Council' },
    { name: 'CISSP', status: 'Future Goal', color: 'purple', provider: 'ISC²' },
    { name: 'CompTIA Network+', status: 'Planned', color: 'blue', provider: 'CompTIA' },
    { name: 'GCIH', status: 'Planned', color: 'blue', provider: 'SANS' },
    { name: 'OSCP', status: 'Future Goal', color: 'purple', provider: 'Offensive Security' },
    { name: 'CompTIA CySA+', status: 'In Progress', color: 'yellow', provider: 'CompTIA' },
    { name: 'CISM', status: 'Future Goal', color: 'purple', provider: 'ISACA' },
    { name: 'GSEC', status: 'Planned', color: 'blue', provider: 'SANS' },
    { name: 'CCNA Security', status: 'Future Goal', color: 'purple', provider: 'Cisco' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            Technical Arsenal
          </h2>
          <div className="w-24 h-1 bg-green-500 mx-auto mb-8"></div>
          <p className="text-gray-400 text-lg">Tools and technologies I use to secure digital environments</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Skills Progress Bars */}
          <div>
            <h3 className="text-2xl font-bold text-green-400 mb-8 flex items-center">
              <Shield className="mr-3" />
              Core Competencies
            </h3>
            <div className="space-y-6">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div key={index} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <Icon className="w-5 h-5 text-green-400 mr-2" />
                        <span className="text-white font-medium">{skill.name}</span>
                      </div>
                      <span className="text-green-400 font-mono">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${index * 200}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Technologies Grid */}
          <div>
            <h3 className="text-2xl font-bold text-green-400 mb-8 flex items-center">
              <Terminal className="mr-3" />
              Technologies & Tools
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {technologies.map((tech, index) => (
                <div
                  key={index}
                  className="bg-black/50 border border-green-500/20 rounded-lg p-3 text-center hover:border-green-500/40 hover:bg-green-500/10 transition-all duration-300 group"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'all 0.6s ease-out'
                  }}
                >
                  <span className="text-gray-300 group-hover:text-green-400 transition-colors duration-300 text-sm font-medium">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-green-400 mb-8 text-center">Certifications & Learning Path</h3>
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-6 min-w-max px-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-gray-900/50 border border-green-500/20 rounded-xl p-6 hover:border-green-500/40 transition-all duration-300 min-w-[280px] flex-shrink-0"
                >
                  <div className="text-center">
                    <h4 className="text-lg font-semibold text-white mb-2">{cert.name}</h4>
                    <p className="text-sm text-gray-400 mb-3">{cert.provider}</p>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        cert.status === 'Completed'
                          ? 'bg-green-500/20 text-green-400'
                          : cert.status === 'In Progress'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : cert.status === 'Planned'
                          ? 'bg-blue-500/20 text-blue-400'
                          : 'bg-purple-500/20 text-purple-400'
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center mt-4">
            <p className="text-gray-500 text-sm">← Scroll horizontally to see all certifications →</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;