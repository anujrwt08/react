
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Send, Shield, Instagram } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'anujrwt08@gmail.com',
      link: 'mailto:anujrwt08@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9643737000 ',
      link: 'tel:+919643737000'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Delhi',
      link: '#'
    }
  ];

  const socialLinks = [
    {
      icon: Instagram,
      label: 'Instagram',
      link: 'https://www.instagram.com/anuj_rawat_08?igsh=MXJ4cGpzODRtczFnbA=='
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      link: 'https://www.linkedin.com/in/anuj-rawat-699525324?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
    },
    {
      icon: Github,
      label: 'GitHub',
      link: 'https://github.com/anujrwt08'
    }
    
  ];

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-green-500 mx-auto mb-8"></div>
          <p className="text-gray-400 text-lg">Let's discuss cybersecurity opportunities and collaborations</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <div className="bg-gradient-to-br from-green-500/20 to-blue-500/20 p-8 rounded-2xl border border-green-500/20 mb-8">
              <h3 className="text-2xl font-bold text-green-400 mb-6 flex items-center">
                <Shield className="mr-3" />
                Contact Information
              </h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.link}
                    className="flex items-center p-4 bg-black/30 rounded-lg hover:bg-black/50 transition-all duration-300 group"
                  >
                    <div className="bg-green-500/20 p-3 rounded-lg mr-4 group-hover:bg-green-500/30 transition-colors duration-300">
                      <info.icon className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">{info.label}</p>
                      <p className="text-white font-medium">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-semibold text-white mb-4">Follow Me</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-500/20 p-3 rounded-lg hover:bg-green-500/30 transition-all duration-300 hover:scale-110"
                    >
                      <social.icon className="w-5 h-5 text-green-400" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="bg-black/50 p-8 rounded-2xl border border-green-500/20">
              <h3 className="text-2xl font-bold text-green-400 mb-6">Send Message</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800/50 border border-green-500/20 rounded-lg text-white placeholder-gray-400 focus:border-green-500/40 focus:outline-none transition-colors duration-300"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800/50 border border-green-500/20 rounded-lg text-white placeholder-gray-400 focus:border-green-500/40 focus:outline-none transition-colors duration-300"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-gray-300 text-sm font-medium mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800/50 border border-green-500/20 rounded-lg text-white placeholder-gray-400 focus:border-green-500/40 focus:outline-none transition-colors duration-300"
                  placeholder="Project Collaboration"
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-300 text-sm font-medium mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-green-500/20 rounded-lg text-white placeholder-gray-400 focus:border-green-500/40 focus:outline-none transition-colors duration-300 resize-none"
                  placeholder="Tell me about your project or opportunity..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-3 px-8 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 hover:transform hover:scale-105"
              >
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center border-t border-green-500/20 pt-8">
          <p className="text-gray-400">
            © 2025 Anuj Rawat. Built with passion for cybersecurity.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
