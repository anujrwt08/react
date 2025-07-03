
// import React from 'react';
// import { ExternalLink, Github, Shield, Network, Bug, Lock, Instagram, Server } from 'lucide-react';
// import { fromUnixTime } from 'date-fns';

// const Projects = () => {
//   const projects = [
//     {
//       title: "Vulnerability Assessment Tool",
//       description: "Automated network vulnerability scanner built with Python. Scans for common security vulnerabilities and generates detailed reports.",
//       technologies: ["Python", "Nmap", "SQLite", "Flask"],
//       icon: Bug,
//       category: "Security Tool",
//       highlights: ["Automated scanning", "Detailed reporting", "Custom vulnerability checks"]
//     },
//     {
//       title: "Network Security Monitor",
//       description: "Real-time network traffic analysis tool that detects suspicious activities and potential security threats.",
//       technologies: ["Python", "Wireshark", "Scapy", "TensorFlow"],
//       icon: Network,
//       category: "Network Security",
//       highlights: ["Real-time monitoring", "Anomaly detection", "Machine learning integration"]
//     },
//     {
//       title: "Secure Web Application",
//       description: "Full-stack web application with implemented security best practices including input validation, authentication, and session management.",
//       technologies: ["React", "Node.js", "JWT", "bcrypt"],
//       icon: Lock,
//       category: "Web Security",
//       highlights: ["Secure authentication", "Input sanitization", "HTTPS implementation"]
//     },
//     {
//       title: "Incident Response Playbook",
//       description: "Comprehensive incident response documentation and automated tools for handling security breaches and threats.",
//       technologies: ["PowerShell", "Python", "Documentation", "Automation"],
//       icon: Shield,
//       category: "Incident Response",
//       highlights: ["Step-by-step procedures", "Automation scripts", "Evidence collection"]
//     },
//     {
//       title: "Employee-Management-System-PHP",
//       description: "A simple and efficient Employee Management System built with PHP and MySQL that allows users to manage employee records with ease. Designed with a clean interface and full CRUD functionality.",
//       technologies: ["PHP ", "MySQL ", "HTML/CSS "],
//       icon: Server,
//       category: "Front-End ",
//       highlights: ["Add, Edit, Delete, and View employee records", "Secure and dynamic database operations", "Clean, user-friendly interface"],
//     }
//   ];

//   return (
//     <section id="projects" className="py-20 px-4 bg-gray-900/50">
//       <div className="max-w-6xl mx-auto">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
//             Security Projects
//           </h2>
//           <div className="w-24 h-1 bg-green-500 mx-auto mb-8"></div>
//           <p className="text-gray-400 text-lg">Hands-on cybersecurity projects demonstrating practical skills</p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8">
//           {projects.map((project, index) => (
//             <div key={index} className="bg-black/50 border border-green-500/20 rounded-xl p-6 hover:border-green-500/40 transition-all duration-300 group hover:transform hover:scale-105">
//               <div className="flex items-center mb-4">
//                 <div className="bg-green-500/20 p-3 rounded-lg mr-4 group-hover:bg-green-500/30 transition-colors duration-300">
//                   <project.icon className="w-6 h-6 text-green-400" />
//                 </div>
//                 <div>
//                   <span className="text-green-400 text-sm font-medium">{project.category}</span>
//                   <h3 className="text-xl font-bold text-white">{project.title}</h3>
//                 </div>
//               </div>

//               <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>

//               <div className="mb-4">
//                 <h4 className="text-sm font-semibold text-green-400 mb-2">Key Features:</h4>
//                 <ul className="text-sm text-gray-400 space-y-1">
//                   {project.highlights.map((highlight, idx) => (
//                     <li key={idx} className="flex items-center">
//                       <div className="w-1 h-1 bg-green-400 rounded-full mr-2"></div>
//                       {highlight}
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               <div className="flex flex-wrap gap-2 mb-6">
//                 {project.technologies.map((tech) => (
//                   <span key={tech} className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs border border-green-500/30">
//                     {tech}
//                   </span>
//                 ))}
//               </div>

//               <div className="flex space-x-4">
//                 <button className="flex items-center text-green-400 hover:text-green-300 transition-colors duration-200">
//                   <Github className="w-4 h-4 mr-1" />
//                   <span className="text-sm">Code</span>
//                 </button>
//                 <button className="flex items-center text-green-400 hover:text-green-300 transition-colors duration-200">
//                   <ExternalLink className="w-4 h-4 mr-1" />
//                   <span className="text-sm">Demo</span>
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="text-center mt-12">
//           <a href="https://github.com/anujrwt08" target="_blank" >
//           <p className="text-gray-400 mb-6">Want to see more of my work?</p>
//           <button className="bg-green-500 hover:bg-green-600 text-black font-semibold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105">
//             View GitHub Profile
//           </button>
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Projects;


import React from 'react';
import { ExternalLink, Github, Shield, Network, Bug, Lock, Server, User } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Vulnerability Assessment Tool",
      description: "Automated network vulnerability scanner built with Python. Scans for common security vulnerabilities and generates detailed reports.",
      technologies: ["Python", "Nmap", "SQLite", "Flask"],
      icon: Bug,
      category: "Security Tool",
      highlights: ["Automated scanning", "Detailed reporting", "Custom vulnerability checks"],
      codeLink: "https://github.com/anujrwt08/vulnerability-assessment-tool",
      demoLink: ""
    },
    {
      title: "Network Security Monitor",
      description: "Real-time network traffic analysis tool that detects suspicious activities and potential security threats.",
      technologies: ["Python", "Wireshark", "Scapy", "TensorFlow"],
      icon: Network,
      category: "Network Security",
      highlights: ["Real-time monitoring", "Anomaly detection", "Machine learning integration"],
      codeLink: "https://github.com/anujrwt08/network-security-monitor",
      demoLink: ""
    },
    {
      title: "Secure Web Application",
      description: "Full-stack web application with implemented security best practices including input validation, authentication, and session management.",
      technologies: ["React", "Node.js", "JWT", "bcrypt"],
      icon: Lock,
      category: "Web Security",
      highlights: ["Secure authentication", "Input sanitization", "HTTPS implementation"],
      codeLink: "https://github.com/anujrwt08/secure-web-app",
      demoLink: "https://secure-app-demo.com"
    },
    {
      title: "Incident Response Playbook",
      description: "Comprehensive incident response documentation and automated tools for handling security breaches and threats.",
      technologies: ["PowerShell", "Python", "Documentation", "Automation"],
      icon: Shield,
      category: "Incident Response",
      highlights: ["Step-by-step procedures", "Automation scripts", "Evidence collection"],
      codeLink: "https://github.com/anujrwt08/incident-response-playbook",
      demoLink: ""
    },
    {
      title: "Employee-Management-System",
      description: "A simple and efficient Employee Management System built with PHP and MySQL that allows users to manage employee records with ease.",
      technologies: ["PHP ", "MySQL ", "HTML/CSS "],
      icon: Server,
      category: "Front-End ",
      highlights: ["Add, Edit, Delete, and View employee records", "Secure and dynamic database operations", "Clean, user-friendly interface"],
      codeLink: "https://github.com/anujrwt08/PRODIGY_FS_02.git",
      demoLink: "https://www.linkedin.com/posts/anuj-rawat-0a7863371_prodigyinfotech-activity-7344650210591027200-rScg?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFwkKr8BswVqwPpY_DMWybmSABn8O76Ao3Q"
    },
    {
      title: "Secure User Authentication🔐",
      description: "A secure and responsive login & registration system built with PHP, HTML, and CSS. Designed to protect user credentials and manage sessions effectively with modern security practices",
      technologies: ["HTML ", "CSS ","PHP "],
      icon: User,
      category: "Authentication / Web Security / Full Stack Basics ",
      highlights: ["Secure password hashing", "SQL injection protection", "Session-based login/logout"],
      codeLink: "https://github.com/anujrwt08/PRODIGY_FS_01.git",
      demoLink: "https://www.linkedin.com/posts/anuj-rawat-0a7863371_prodigyinfotech-activity-7344599725687353345-8W9X?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFwkKr8BswVqwPpY_DMWybmSABn8O76Ao3Q"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-gray-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            Security Projects
          </h2>
          <div className="w-24 h-1 bg-green-500 mx-auto mb-8"></div>
          <p className="text-gray-400 text-lg">Hands-on cybersecurity projects demonstrating practical skills</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-black/50 border border-green-500/20 rounded-xl p-6 hover:border-green-500/40 transition-all duration-300 group hover:transform hover:scale-105">
              <div className="flex items-center mb-4">
                <div className="bg-green-500/20 p-3 rounded-lg mr-4 group-hover:bg-green-500/30 transition-colors duration-300">
                  <project.icon className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <span className="text-green-400 text-sm font-medium">{project.category}</span>
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                </div>
              </div>

              <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-green-400 mb-2">Key Features:</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-center">
                      <div className="w-1 h-1 bg-green-400 rounded-full mr-2"></div>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span key={tech} className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs border border-green-500/30">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex space-x-4">
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-green-400 hover:text-green-300 transition-colors duration-200"
                >
                  <Github className="w-4 h-4 mr-1" />
                  <span className="text-sm">Code</span>
                </a>

                {project.demoLink ? (
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-green-400 hover:text-green-300 transition-colors duration-200"
                  >
                    <ExternalLink className="w-4 h-4 mr-1" />
                    <span className="text-sm">Demo</span>
                  </a>
                ) : (
                  <span className="flex items-center text-gray-500 cursor-not-allowed">
                    <ExternalLink className="w-4 h-4 mr-1" />
                    <span className="text-sm">No Demo</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="https://github.com/anujrwt08" target="_blank" rel="noopener noreferrer">
            <p className="text-gray-400 mb-6">Want to see more of my work?</p>
            <button className="bg-green-500 hover:bg-green-600 text-black font-semibold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105">
              View GitHub Profile
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
