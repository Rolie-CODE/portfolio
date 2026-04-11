import { useEffect, useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Github,
  Linkedin,
  MessageCircle,
  Instagram,
  Monitor,
  Server,
  Terminal,
  Joystick
} from 'lucide-react';
import profileImg from "@/assets/me.jpg";
import { useMediaGallery } from '@/hooks/useMediaGallery';
import { MediaGallery } from '@/components/MediaGallery';

const socialLinks = [
  {
    name: 'GitHub',
    icon: Github,
    url: 'https://github.com/jhayonline',
    color: 'hover:text-white hover:bg-gray-700'
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    url: 'https://www.linkedin.com/authwall?trkInfo=AQHurHjDLMBR0wAAAZkWotBoMVyKuKL7MdlhJWSGOnDb3mua5HmaCtAaLDNk-sGLw1blwMnpMacNF48IIypT-zVG9IJ-GO97gMFr9YGgKTUKxA0bAMW7_0lTYshnA2qijK155ao=&original_referer=https://samueltagoe.netlify.app/&sessionRedirect=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fsamuel-tagoe-9116472b4%2F',
    color: 'hover:text-blue-400 hover:bg-blue-900/20'
  },
  {
    name: 'WhatsApp',
    icon: MessageCircle,
    url: 'https://wa.me/233540237212',
    color: 'hover:text-green-400 hover:bg-green-900/20'
  },
  {
    name: 'Instagram',
    icon: Instagram,
    url: 'https://www.instagram.com/jhay_the.programmer/',
    color: 'hover:text-pink-400 hover:bg-pink-900/20'
  }
];

const contactInfo = [
  {
    icon: Mail,
    label: 'EMAIL',
    value: 'jhay@luxid.dev',
    href: 'mailto:jhay@luxid.dev'
  },
  {
    icon: Phone,
    label: 'PHONE',
    value: '+233 53 242 3078',
    href: 'tel:+233532423078'
  },
  {
    icon: MapPin,
    label: 'LOCATION',
    value: 'Accra, Ghana'
  }
];

const skills = [
  { name: 'Frontend', icon: Monitor, level: 90 },
  { name: 'Backend', icon: Server, level: 85 },
  { name: 'Systems Programming', icon: Terminal, level: 75 },
  { name: 'Game Development', icon: Joystick, level: 50 }
];

export function PortfolioSidebar() {
  const gallery = useMediaGallery();

  // State to control animated width
  const [animatedLevels, setAnimatedLevels] = useState(
    skills.map(() => 0) // start from 0%
  );

  useEffect(() => {
    const animate = () => {
      setAnimatedLevels(skills.map(() => 0)); // reset to 0
      setTimeout(() => {
        setAnimatedLevels(skills.map((skill) => skill.level)); // animate to actual levels
      }, 100); // small delay so CSS transitions kick in
    };

    animate(); // run once on mount

    const interval = setInterval(() => {
      animate();
    }, 60000); // every 1 min

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <aside className="w-full bg-gradient-to-b from-gray-900 to-black rounded-2xl border border-gray-700/30 shadow-xl overflow-hidden h-fit sticky top-8">
        <div className="h-full flex flex-col p-6 text-white relative">
          {/* Animated background elements */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-32 h-32 bg-cyan-500 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-24 h-24 bg-blue-500 rounded-full blur-2xl animate-pulse delay-1000"></div>
          </div>

          {/* Profile Section with clickable image */}
          <div className="flex flex-col items-center text-center mb-8 relative z-10">
            <div
              className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 mb-4 flex items-center justify-center overflow-hidden border-2 border-cyan-400/30 shadow-lg shadow-cyan-500/10 cursor-pointer group relative"
              onClick={() => gallery.openModal()}
            >
              <img
                src={profileImg}
                alt="Samuel Tagoe"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              {/* Click me indicator */}
              <div className="absolute inset-0 bg-cyan-400/0 flex items-center justify-center rounded-full transition-all duration-300 group-hover:bg-cyan-400/20">
                <span className="text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 px-2 py-1 rounded-full">
                  Click me!
                </span>
              </div>
            </div>

            <h1 className="text-xl font-bold text-white mb-1 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Samuel Tagoe
            </h1>
            <p className="text-sm text-gray-300 mb-2">
              Software Engineer
            </p>
            <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto my-2 rounded-full"></div>
          </div>

          {/* Skills Progress */}
          <div className="mb-6 relative z-10">
            <h3 className="text-xs text-gray-400 uppercase tracking-wide mb-3 pl-2">
              SKILLS
            </h3>
            <div className="space-y-3">
              {skills.map((skill, idx) => (
                <div key={skill.name} className="flex items-center gap-3">
                  <div className="p-2 bg-cyan-900/30 rounded-lg flex-shrink-0">
                    <skill.icon className="w-4 h-4 text-cyan-400" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-300">{skill.name}</span>
                      <span className="text-xs text-cyan-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 h-1.5 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${animatedLevels[idx]}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4 mb-6 relative z-10">
            <h3 className="text-xs text-gray-400 uppercase tracking-wide mb-3 pl-2">CONTACT</h3>
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="p-2 bg-cyan-900/30 rounded-lg flex-shrink-0">
                  <item.icon className="w-4 h-4 text-cyan-400" />
                </div>

                <div className="flex-1">
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-gray-200 hover:text-white transition-colors break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-gray-200">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="mt-auto relative z-10">
            <h3 className="text-xs text-gray-400 uppercase tracking-wide mb-3 pl-2">CONNECT</h3>
            <div className="flex gap-2 justify-center">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl bg-gray-800/50 backdrop-blur-sm transition-all duration-300 ${social.color}`}
                  title={social.name}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Get in Touch Button */}
          <div className="mt-4 relative z-10">
            <a
              href="mailto:samuel.tagoe@email.com"
              className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-4 py-3 rounded-xl text-sm font-medium hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30"
            >
              <Mail className="w-4 h-4" />
              Get In Touch
            </a>
          </div>
        </div>
      </aside>

      <MediaGallery {...gallery} />
    </>
  );
}
