import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';

/**
 * ------------------------------------------------------------------
 * INTERNAL ICON COMPONENTS (Replaces lucide-react to prevent crash)
 * ------------------------------------------------------------------
 */
const IconBase = ({ children, ...props }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    {children}
  </svg>
);

const Github = (props) => (
  <IconBase {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </IconBase>
);

const Linkedin = (props) => (
  <IconBase {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </IconBase>
);

const Mail = (props) => (
  <IconBase {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </IconBase>
);

const Phone = (props) => (
  <IconBase {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </IconBase>
);

const Code2 = (props) => (
  <IconBase {...props}>
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    <path d="m14.5 4-5 16" />
  </IconBase>
);

const Database = (props) => (
  <IconBase {...props}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5V19A9 3 0 0 0 21 19V5" />
    <path d="M3 12A9 3 0 0 0 21 12" />
  </IconBase>
);

const Server = (props) => (
  <IconBase {...props}>
    <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
    <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
    <line x1="6" x2="6.01" y1="6" y2="6" />
    <line x1="6" x2="6.01" y1="18" y2="18" />
  </IconBase>
);

const Terminal = (props) => (
  <IconBase {...props}>
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" x2="20" y1="19" y2="19" />
  </IconBase>
);

const Cpu = (props) => (
  <IconBase {...props}>
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <rect x="9" y="9" width="6" height="6" />
    <path d="M15 2v2" />
    <path d="M15 20v2" />
    <path d="M2 15h2" />
    <path d="M2 9h2" />
    <path d="M20 15h2" />
    <path d="M20 9h2" />
    <path d="M9 2v2" />
    <path d="M9 20v2" />
  </IconBase>
);

const Globe = (props) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="10" />
    <line x1="2" x2="22" y1="12" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </IconBase>
);

const ExternalLink = (props) => (
  <IconBase {...props}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" x2="21" y1="14" y2="3" />
  </IconBase>
);

const ChevronDown = (props) => (
  <IconBase {...props}>
    <path d="m6 9 6 6 6-6" />
  </IconBase>
);

const Menu = (props) => (
  <IconBase {...props}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </IconBase>
);

const X = (props) => (
  <IconBase {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 18 18" />
  </IconBase>
);

const ShieldCheck = (props) => (
  <IconBase {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <path d="m9 12 2 2 4-4" />
  </IconBase>
);

const Layers = (props) => (
  <IconBase {...props}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </IconBase>
);

const Download = (props) => (
  <IconBase {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </IconBase>
);

const FileText = (props) => (
  <IconBase {...props}>
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" x2="8" y1="13" y2="13" />
    <line x1="16" x2="8" y1="17" y2="17" />
    <line x1="10" x2="8" y1="9" y2="9" />
  </IconBase>
);

const Send = (props) => (
  <IconBase {...props}>
    <line x1="22" x2="11" y1="2" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </IconBase>
);

const Sparkles = (props) => (
  <IconBase {...props}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M9 5H5" />
  </IconBase>
);

const Users = (props) => (
  <IconBase {...props}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </IconBase>
);

const Bot = (props) => (
  <IconBase {...props}>
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </IconBase>
);

const Loader2 = (props) => (
  <IconBase {...props}>
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </IconBase>
);

const XCircle = (props) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6" />
    <path d="m9 9 6 6" />
  </IconBase>
);

const CheckCircle2 = (props) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </IconBase>
);



/**
 * ------------------------------------------------------------------
 * UTILITIES
 * ------------------------------------------------------------------
 */

// Function to generate a professional resume and trigger PDF print
const generateResume = () => {
  const resumeWindow = window.open('', '_blank');
  
  const resumeContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Resume - Mantripragada Abhinav</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Roboto:wght@400;500&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Roboto', sans-serif;
          line-height: 1.35;
          color: #2d3436;
          font-size: 10.5px;
          background: #fff;
          padding: 0.35in;
        }
        
        @media print {
          @page { margin: 0.3in; size: letter; }
          body { padding: 0.3in; }
          .no-print { display: none; }
          a { text-decoration: none; color: inherit; }
        }

        /* Header */
        header {
          margin-bottom: 8px;
          padding-bottom: 7px;
          border-bottom: 2.5px solid #0A74DA;
        }
        
        .name {
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: #000;
          margin: 0 0 1px 0;
          letter-spacing: 0.5px;
        }
        
        .title {
          font-size: 10px;
          color: #0A74DA;
          font-weight: 600;
          margin-bottom: 3px;
          letter-spacing: 0.3px;
        }
        
        .contact-info {
          font-size: 8.5px;
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          color: #555;
        }

        /* Sections */
        section {
          margin-bottom: 6px;
        }
        
        h2 {
          font-family: 'Poppins', sans-serif;
          font-size: 11px;
          font-weight: 700;
          color: #fff;
          background: #0A74DA;
          padding: 3px 6px;
          margin-bottom: 5px;
          text-transform: uppercase;
          letter-spacing: 0.4px;
        }
        
        .entry {
          margin-bottom: 6px;
        }
        
        .entry-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 1px;
        }
        
        .entry-title {
          font-family: 'Poppins', sans-serif;
          font-size: 10.5px;
          font-weight: 700;
          color: #000;
        }
        
        .date-badge {
          font-size: 8.5px;
          color: #666;
          font-weight: 500;
          background: #f0f0f0;
          padding: 1px 5px;
          border-radius: 2px;
        }
        
        .subtitle {
          font-size: 9px;
          color: #666;
          font-weight: 500;
          margin-bottom: 2px;
        }
        
        ul {
          margin: 2px 0 0 18px;
          padding: 0;
          list-style: none;
        }
        
        li {
          font-size: 9.5px;
          margin-bottom: 1.5px;
          line-height: 1.35;
          position: relative;
          padding-left: 0;
        }
        
        li:before {
          content: "▸";
          color: #0A74DA;
          font-weight: bold;
          position: absolute;
          left: -12px;
        }

        /* Skills Grid */
        .skills-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }
        
        .skill-group {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        
        .skill-label {
          font-weight: 600;
          color: #0A74DA;
          font-size: 9px;
        }
        
        .skill-items {
          font-size: 9px;
          color: #444;
          line-height: 1.3;
        }

        .btn-print {
          position: fixed;
          top: 15px;
          right: 15px;
          background: #0A74DA;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 600;
          font-size: 11px;
          box-shadow: 0 2px 8px rgba(10, 116, 218, 0.3);
          z-index: 10;
        }
        .btn-print:hover { background: #085bb0; }
      </style>
    </head>
    <body>
      <button onclick="window.print()" class="no-print btn-print">Save as PDF</button>

      <!-- Header -->
      <header>
        <div class="name">MANTRIPRAGADA RAMA NAGA SAI ABHINAV</div>
        <div class="title">Full-Stack Developer | CSE Final Year Student</div>
        <div class="contact-info">
          <span>📧 mantripragadaabhinav@gmail.com</span>
          <span>📱 +91 8185923808</span>
          <span>🔗 github.com/abhinav081105</span>
        </div>
      </header>

      <!-- Education -->
      <section>
        <h2>Education</h2>
        <div class="entry">
          <div class="entry-header">
            <div class="entry-title">B.Tech Computer Science Engineering</div>
            <span class="date-badge">2023 – 2027</span>
          </div>
          <div class="subtitle">Lendi Institute of Engineering & Technology (JNTU-GV)</div>
        </div>
      </section>

      <!-- Technical Skills -->
      <section>
        <h2>Skills</h2>
        <div class="skills-container">
          <div class="skill-group">
            <div class="skill-label">Languages</div>
            <div class="skill-items">Java • Python • C • JavaScript</div>
          </div>
          <div class="skill-group">
            <div class="skill-label">Frontend</div>
            <div class="skill-items">React.js • HTML5 • CSS3 • Tailwind</div>
          </div>
          <div class="skill-group">
            <div class="skill-label">Backend & DB</div>
            <div class="skill-items">Node.js • Firebase • MongoDB</div>
          </div>
          <div class="skill-group">
            <div class="skill-label">Tools & Concepts</div>
            <div class="skill-items">Git • DSA • Cybersecurity • Linux</div>
          </div>
        </div>
      </section>

      <!-- Projects -->
      <section>
        <h2>Projects</h2>
        
        <div class="entry">
          <div class="entry-header">
            <div class="entry-title">College Roll Number Management System</div>
            <span class="date-badge">2026</span>
          </div>
          <div class="subtitle">JavaScript • Firebase • Admin Dashboard</div>
          <ul>
            <li><strong>Architected</strong> dynamic dashboard automating roll number generation for 3 batches (2022-2025)</li>
            <li><strong>Reduced</strong> manual data entry errors by <strong>90%</strong> with complex lateral entry logic</li>
            <li><strong>Implemented</strong> role-based access control for 50+ Class Representatives</li>
          </ul>
        </div>

        <div class="entry">
          <div class="entry-header">
            <div class="entry-title">Attendance Marking Portal</div>
            <span class="date-badge">2025</span>
          </div>
          <div class="subtitle">HTML5 • CSS3 • JavaScript • Real-Time Tracking</div>
          <ul>
            <li><strong>Deployed</strong> web-based system managing <strong>280+ students</strong> daily with filtering & export</li>
            <li><strong>Optimized</strong> vanilla stack for lightweight performance on low-end institutional hardware</li>
          </ul>
        </div>

        <div class="entry">
          <div class="entry-header">
            <div class="entry-title">QR-Based Inventory Tracker</div>
            <span class="date-badge">2025</span>
          </div>
          <div class="subtitle">Full-Stack JavaScript • QR Code Integration</div>
          <ul>
            <li><strong>Engineered</strong> full-stack solution replacing manual logbooks with <strong>real-time digital tracking</strong></li>
          </ul>
        </div>
      </section>

      <!-- Experience -->
      <section>
        <h2>Experience</h2>
        <div class="entry">
          <div class="entry-header">
            <div class="entry-title">Academic Developer & Tech Lead</div>
            <span class="date-badge">2023 – Present</span>
          </div>
          <div class="subtitle">Lendi Institute of Engineering & Technology</div>
          <ul>
            <li><strong>Developed</strong> production-grade systems for institutional software requirements</li>
            <li><strong>Configured</strong> complex network simulations using Cisco Packet Tracer for 200+ students</li>
            <li><strong>Conducted</strong> peer workshops on Web Development & Git version control for 50+ developers</li>
          </ul>
        </div>
      </section>
      
      <script>
        document.addEventListener('DOMContentLoaded', function() {
          // Let user click Save as PDF button
        });
      </script>
    </body>
    </html>
  `;

  resumeWindow.document.write(resumeContent);
  resumeWindow.document.close();
};

/**
 * ------------------------------------------------------------------
 * HOOKS & CUSTOM COMPONENTS
 * ------------------------------------------------------------------
 */

// Custom hook for scroll reveal animation
const useScrollReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);
};

// Custom Cursor Component
const CustomCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      if (cursorRef.current && followerRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        setTimeout(() => {
          if (followerRef.current) {
            followerRef.current.style.transform = `translate3d(${e.clientX - 20}px, ${e.clientY - 20}px, 0)`;
          }
        }, 80);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      <div ref={cursorRef} className="fixed w-3 h-3 bg-[#0A74DA] rounded-full pointer-events-none z-[9999] mix-blend-screen hidden md:block" style={{ left: 0, top: 0 }} />
      <div ref={followerRef} className="fixed w-12 h-12 border border-[#0A74DA] rounded-full pointer-events-none z-[9998] opacity-50 hidden md:block transition-transform duration-200 ease-out" style={{ left: 0, top: 0 }} />
    </>
  );
};

/**
 * ------------------------------------------------------------------
 * ANIMATED BACKGROUND (Canvas API)
 * ------------------------------------------------------------------
 */
const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    const particles = [];
    const particleCount = width < 768 ? 40 : 80;
    const connectionDistance = 150;
    const mouseDistance = 200;

    let mouse = { x: null, y: null };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    });

    window.addEventListener('resize', () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
        this.color = '#0A74DA';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        if (mouse.x != null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouseDistance) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouseDistance - distance) / mouseDistance;
            const directionX = forceDirectionX * force * this.size;
            const directionY = forceDirectionY * force * this.size;
            this.x -= directionX * 0.5;
            this.y -= directionY * 0.5;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
          let dx = particles[a].x - particles[b].x;
          let dy = particles[a].y - particles[b].y;
          let distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(10, 116, 218, ${1 - distance / connectionDistance})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 bg-[#0d1117]" />;
};

/**
 * ------------------------------------------------------------------
 * SUB-COMPONENTS
 * ------------------------------------------------------------------
 */

const SectionTitle = ({ children, subtitle }) => (
  <div className="mb-12 text-center reveal-on-scroll">
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 relative inline-block group cursor-default">
      <span className="text-[#0A74DA] font-mono mr-2 opacity-50 group-hover:opacity-100 transition-opacity">&lt;</span>
      <AnimatedName 
        text={children}
        className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:to-[#0A74DA] transition-all duration-300 block"
      />
      <span className="text-[#0A74DA] font-mono ml-2 opacity-50 group-hover:opacity-100 transition-opacity">/&gt;</span>
    </h2>
    {subtitle && <p className="text-gray-400 mt-2 max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

const SkillCard = ({ title, items, icon: Icon }) => (
  <div className="reveal-on-scroll bg-[#161b22] border border-[#30363d] p-6 rounded-xl hover:border-[#0A74DA] transition-all duration-300 hover:shadow-[0_0_20px_rgba(10,116,218,0.15)] hover:-translate-y-2 group h-full relative overflow-hidden">
    <div className="absolute top-0 right-0 w-20 h-20 bg-[#0A74DA]/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
    <div className="flex items-center mb-4 relative z-10">
      <div className="p-2 bg-[#0A74DA]/10 rounded-lg mr-3 group-hover:bg-[#0A74DA]/20 transition-colors">
        <Icon className="w-6 h-6 text-[#0A74DA]" />
      </div>
      <h3 className="text-xl font-bold text-gray-100">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2 relative z-10">
      {items.map((skill, idx) => (
        <span key={idx} className="px-3 py-1 bg-[#0d1117] border border-[#30363d] rounded-full text-sm text-gray-300 font-mono hover:text-[#0A74DA] hover:border-[#0A74DA] transition-colors cursor-default">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const ProjectCard = ({ title, year, desc, points, tags, icon: Icon }) => {

  return (
    <div className="reveal-on-scroll bg-[#161b22] border border-[#30363d] rounded-xl overflow-hidden hover:border-[#0A74DA] transition-all duration-300 flex flex-col h-full group hover:shadow-2xl relative">
      <div className="p-6 flex-1 relative z-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#0A74DA] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="flex justify-between items-start mb-4">
          <div className="p-3 bg-gradient-to-br from-[#1c2128] to-[#0d1117] rounded-lg border border-[#30363d] group-hover:border-[#0A74DA]/50 transition-colors shadow-lg">
            <Icon className="w-8 h-8 text-[#0A74DA]" />
          </div>
          <span className="px-2 py-1 text-xs font-mono text-[#0A74DA] bg-[#0A74DA]/10 rounded border border-[#0A74DA]/20">
            {year}
          </span>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#0A74DA] transition-colors">{title}</h3>
        <p className="text-gray-400 mb-4 text-sm">{desc}</p>
        <ul className="space-y-2 mb-6">
          {points.map((pt, i) => (
            <li key={i} className="flex items-start text-sm text-gray-300">
              <span className="mr-2 text-[#0A74DA] mt-1">▹</span>
              {pt}
            </li>
          ))}
        </ul>
      </div>
      <div className="px-6 py-4 bg-[#0d1117] border-t border-[#30363d] flex flex-wrap gap-2">
        {tags.map((tag, i) => (
          <span key={i} className="text-xs text-gray-400 font-mono">#{tag}</span>
        ))}
      </div>
    </div>
  );
};

const ServiceCard = ({ title, desc, icon: Icon }) => (
  <div className="reveal-on-scroll bg-[#161b22]/80 backdrop-blur-sm border border-[#30363d] p-6 rounded-xl hover:-translate-y-2 transition-transform duration-300 hover:border-[#0A74DA] hover:bg-[#1c2128]">
    <Icon className="w-10 h-10 text-[#0A74DA] mb-4 transform group-hover:scale-110 transition-transform" />
    <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

/**
 * ------------------------------------------------------------------
 * ANIMATED NAME COMPONENT (Japanese ↔ English Transition)
 * ------------------------------------------------------------------
 */
const AnimatedName = ({ text, className = '', isLarge = false }) => {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const [charStates, setCharStates] = useState(text.split('').map(() => false));
  const intervalRef = useRef(null);
  const timeoutRef = useRef(null);
  
  // Japanese katakana mapping for each character
  const japaneseMap = {
    'M': 'マ', 'a': 'ア', 'n': 'ン', 't': 'ト', 'r': 'ラ', 'i': 'イ', 'p': 'プ', 'g': 'グ', 'd': 'ド',
    'A': 'ア', 'b': 'ブ', 'h': 'ハ', 'v': 'ヴ'
  };
  
  const handleMouseEnter = () => {
    setIsHovering(true);
    let currentIndex = 0;
    const chars = text.split('');
    
    const animate = () => {
      if (currentIndex < chars.length) {
        // Show Japanese character first
        setDisplayText(
          chars
            .map((char, idx) => {
              if (idx < currentIndex) return char; // Already transitioned
              if (idx === currentIndex) return japaneseMap[char] || char; // Show japanese
              return char;
            })
            .join('')
        );
        
        currentIndex++;
        timeoutRef.current = setTimeout(animate, 80);
      }
    };
    
    animate();
  };
  
  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);
    
    // Reverse transition back to English
    let reverseIndex = text.length - 1;
    const chars = text.split('');
    
    const reverseAnimate = () => {
      if (reverseIndex >= 0) {
        setDisplayText(
          chars
            .map((char, idx) => {
              if (idx >= reverseIndex) return char;
              return japaneseMap[char] || char;
            })
            .join('')
        );
        reverseIndex--;
        timeoutRef.current = setTimeout(reverseAnimate, 80);
      } else {
        setDisplayText(text);
        setIsHovering(false);
      }
    };
    
    reverseAnimate();
  };
  
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);
  
  return (
    <span
      className={`${className} inline-block cursor-pointer transition-all duration-300 ${
        isHovering ? 'text-[#00d4ff] drop-shadow-[0_0_8px_rgba(0,212,255,0.5)]' : ''
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {displayText}
    </span>
  );
};

/**
 * ------------------------------------------------------------------
 * MAIN APP COMPONENT
 * ------------------------------------------------------------------
 */
export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success
  
  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Initialize EmailJS with public key (optional but helps ensure auth)
  useEffect(() => {
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (PUBLIC_KEY && emailjs && typeof emailjs.init === 'function') {
      try { emailjs.init(PUBLIC_KEY); } catch (e) { console.warn('EmailJS init failed', e); }
    }
  }, []);

  // Handle Contact Form Input
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle Send Message using EmailJS (client-side)
  const handleSendMessage = (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    };

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then(() => {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setFormStatus('idle'), 5000);
      })
      .catch((err) => {
        console.error('EmailJS error', err);
        setFormStatus('idle');
        alert('Failed to send message. Please try again later or use the mail link.');
      });
  };

    // Phone modal visibility state and helper functions
    const [phoneOptionsVisible, setPhoneOptionsVisible] = useState(false);
    const phoneNumber = '+918185923808';

    // Open Gmail compose window in a new tab with prefilled recipient
    const openGmailCompose = ({ to = 'mantripragadaabhinav@gmail.com', subject = '', body = '' } = {}) => {
      const params = new URLSearchParams();
      if (to) params.set('to', to);
      if (subject) params.set('su', subject);
      if (body) params.set('body', body);
      const url = `https://mail.google.com/mail/?view=cm&fs=1&${params.toString()}`;
      window.open(url, '_blank');
    };

    const openWhatsApp = () => {
      const num = phoneNumber.replace(/[^0-9]/g, '');
      const waUrl = `https://wa.me/${num}`;
      window.open(waUrl, '_blank');
      setPhoneOptionsVisible(false);
    };

    const makeCall = () => {
      window.location.href = `tel:${phoneNumber}`;
      setPhoneOptionsVisible(false);
    };

  // Initialize scroll animations
  useScrollReveal();

  const scrollTo = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'services', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Experience', id: 'experience' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <div className="min-h-screen font-sans bg-[#0d1117] text-gray-300 selection:bg-[#0A74DA] selection:text-white overflow-x-hidden cursor-none-md">
      <CustomCursor />
      <ParticleBackground />

      {/* NAVBAR */}
      <nav className="fixed w-full z-50 top-0 left-0 bg-[#0d1117]/90 backdrop-blur-lg border-b border-[#30363d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0 cursor-pointer group" onClick={() => scrollTo('home')}>
              <span className="text-2xl font-bold text-white font-mono group-hover:text-[#0A74DA] transition-colors tracking-tighter">
                ABHINAV<span className="text-[#0A74DA]">.dev</span>
              </span>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollTo(link.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 font-mono relative group ${
                      activeSection === link.id
                        ? 'text-[#0A74DA]'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    <span className="text-[#0A74DA] mr-1 opacity-60">0{navLinks.indexOf(link) + 1}.</span>
                    {link.name}
                    <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#0A74DA] transform origin-left transition-transform duration-300 ${activeSection === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                  </button>
                ))}
                
                {/* Resume Button in Nav */}
                <button 
                  onClick={generateResume}
                  className="px-4 py-2 border border-[#0A74DA] text-[#0A74DA] text-xs font-mono rounded hover:bg-[#0A74DA]/10 transition-all ml-4 flex items-center gap-2"
                >
                  <FileText className="w-3 h-3" /> Resume
                </button>
              </div>
            </div>

            <div className="md:hidden flex items-center gap-4">
              <button 
                onClick={generateResume}
                className="text-[#0A74DA]"
              >
                <Download className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-[#161b22] focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-[#0d1117] border-b border-[#30363d] animate-fade-in-down">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollTo(link.id)}
                  className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-[#161b22]"
                >
                  <span className="text-[#0A74DA] mr-2">0{navLinks.indexOf(link) + 1}.</span>
                  {link.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-4 pt-20 pb-20 overflow-hidden">
        {/* Animated background orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#0A74DA]/10 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute -bottom-32 right-10 w-96 h-96 bg-[#0A74DA]/5 rounded-full blur-3xl animate-blob" style={{animationDelay: '2s'}}></div>
        
        {/* Grid background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A74DA]/20 to-transparent"></div>
        </div>

        <div className="max-w-6xl mx-auto text-left w-full z-10">
          {/* Animated intro line */}
          <div className="flex items-center gap-3 mb-6 animate-fade-in-down">
            <span className="w-10 h-[2px] bg-gradient-to-r from-[#0A74DA] to-transparent"></span>
            <p className="font-mono text-sm md:text-base text-[#0A74DA] font-semibold tracking-widest">WELCOME TO MY PORTFOLIO</p>
          </div>
          
          {/* Main headline with gradient and animated names */}
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight animate-fade-in-up tracking-tighter">
            <span className="inline-block">
              <AnimatedName 
                text="Mantripragada"
                className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-[#0A74DA] animate-gradient-shift block"
              />
            </span>
            <br />
            <span className="inline-block">
              <AnimatedName 
                text="Abhinav"
                className="bg-clip-text text-transparent bg-gradient-to-r from-[#0A74DA] to-white block"
              />
            </span>
          </h1>

          {/* Subtitle with animation */}
          <div className="max-w-2xl mb-8 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-100 mb-4">
              I build <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A74DA] to-[#00d4ff] font-black">scalable</span> web experiences
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-[#0A74DA] to-[#00d4ff] rounded-full"></div>
          </div>

          {/* Description */}
          <p className="max-w-2xl text-gray-300 text-lg md:text-xl mb-10 leading-relaxed animate-fade-in-up font-light" style={{animationDelay: '0.4s'}}>
            Final-Year CSE Student & Full-Stack Developer crafting robust solutions that solve real-world problems. From institutional systems managing thousands to intuitive interfaces—I bridge complex backend logic with seamless user experiences.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up mb-12" style={{animationDelay: '0.6s'}}>
            <button 
              onClick={() => scrollTo('projects')}
              className="px-8 py-4 bg-gradient-to-r from-[#0A74DA] to-[#0883c4] text-white font-semibold rounded-lg hover:shadow-2xl hover:shadow-[#0A74DA]/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 group relative overflow-hidden"
            >
              <span className="absolute inset-0 bg-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
              <span className="relative flex items-center gap-2">
                Explore My Work
                <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </span>
            </button>
            
            <button 
              onClick={generateResume}
              className="px-8 py-4 border-2 border-[#0A74DA] text-[#0A74DA] font-semibold rounded-lg hover:bg-[#0A74DA]/10 hover:shadow-lg hover:shadow-[#0A74DA]/30 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 group backdrop-blur-sm bg-[#0d1117]/50"
            >
              <Download className="w-5 h-5 group-hover:animate-bounce" />
              Get Resume
            </button>
          </div>

          {/* Stats or features */}
          <div className="flex flex-wrap gap-8 mb-12 animate-fade-in-up text-sm md:text-base" style={{animationDelay: '0.8s'}}>
            <div className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-[#0A74DA]/20 flex items-center justify-center group-hover:bg-[#0A74DA]/40 transition-colors">
                <Code2 className="w-5 h-5 text-[#0A74DA]" />
              </div>
              <div>
                <div className="text-[#0A74DA] font-bold">3+</div>
                <div className="text-gray-400 text-xs">Production Projects</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-[#0A74DA]/20 flex items-center justify-center group-hover:bg-[#0A74DA]/40 transition-colors">
                <Users className="w-5 h-5 text-[#0A74DA]" />
              </div>
              <div>
                <div className="text-[#0A74DA] font-bold">280+</div>
                <div className="text-gray-400 text-xs">Users Impacted</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-[#0A74DA]/20 flex items-center justify-center group-hover:bg-[#0A74DA]/40 transition-colors">
                <Sparkles className="w-5 h-5 text-[#0A74DA]" />
              </div>
              <div>
                <div className="text-[#0A74DA] font-bold">5+</div>
                <div className="text-gray-400 text-xs">Core Technologies</div>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="flex flex-col items-center gap-2 text-[#0A74DA]">
              <span className="text-sm font-mono">Scroll to explore</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>

        {/* Floating code element */}
        <div className="absolute right-0 top-1/4 w-fit max-w-xs hidden lg:block opacity-10 select-none animate-pulse pointer-events-none">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A74DA] to-transparent blur-2xl"></div>
            <pre className="font-mono text-xs text-[#0A74DA] relative bg-[#0d1117]/30 rounded-lg p-4 backdrop-blur-sm">
{`// Building the future
                
const developer = {
  name: "Abhinav",
  passion: "Web Dev",
  status: "Open",
  ready: true
};`}
            </pre>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-4 bg-[#0d1117] relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#161b22] to-transparent pointer-events-none"></div>
        <div className="max-w-5xl mx-auto relative z-10">
          <SectionTitle>About Me</SectionTitle>
          <div className="grid md:grid-cols-3 gap-12 items-start reveal-on-scroll">
            <div className="md:col-span-2 space-y-6 text-gray-400 leading-relaxed text-lg">
              <p>
                Hello! I'm a Final-year Computer Science Engineering student at <span className="text-white font-semibold">JNTU-GV (Lendi Institute of Engineering & Technology)</span>. 
                My journey in technology is driven by a desire to solve real-world problems through code.
              </p>
              <p>
                I don't just write code; I build systems. My focus has been on developing practical applications like <span className="text-[#0A74DA] font-medium">attendance portals</span>, <span className="text-[#0A74DA] font-medium">inventory trackers</span>, and <span className="text-[#0A74DA] font-medium">roll number management systems</span> that streamline administrative processes.
              </p>
              <p>
                Currently, I'm deepening my expertise in <span className="text-white">Full-Stack Development</span>, exploring <span className="text-white">DevOps</span> culture, and strengthening my foundation in <span className="text-white">Cybersecurity</span>.
              </p>
              
              <div className="mt-8 pt-8 border-t border-[#30363d]">
                <h3 className="text-white font-bold mb-4 font-mono text-lg flex items-center gap-2">
                  <span className="text-[#0A74DA]">→</span> Education
                </h3>
                <div className="relative pl-6 border-l-2 border-[#30363d] space-y-8 hover:border-[#0A74DA] transition-colors duration-300">
                  <div className="relative">
                    <span className="absolute -left-[32px] top-1 h-4 w-4 rounded-full border-4 border-[#0d1117] bg-[#0A74DA]"></span>
                    <h4 className="text-white font-bold text-xl">B.Tech in Computer Science Engineering</h4>
                    <p className="text-[#0A74DA] text-sm font-mono mb-1">2023 - 2027 (Expected)</p>
                    <p className="text-sm">Lendi Institute of Engineering & Technology</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Image Frame */}
            <div className="relative group mx-auto md:mx-0 max-w-[280px]">
              <div className="absolute inset-0 border-2 border-[#0A74DA] rounded opacity-50 translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"></div>
              <div className="relative bg-[#161b22] rounded overflow-hidden aspect-square filter grayscale hover:grayscale-0 transition-all duration-300 border border-[#30363d]">
                <img 
                  src="https://image2url.com/r2/default/images/1770129026601-eed867b0-f57c-44f1-9297-e9da5fed9e94.jpg" 
                  alt="Mantripragada Abhinav" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 px-4 bg-[#161b22]/30 backdrop-blur-sm border-y border-[#30363d]/50">
        <div className="max-w-6xl mx-auto">
          <SectionTitle subtitle="Technological arsenal and core competencies.">Technical Skills</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkillCard 
              title="Languages" 
              icon={Terminal}
              items={['Java', 'Python', 'C', 'Assembly', 'JavaScript']}
            />
            <SkillCard 
              title="Web & Backend" 
              icon={Globe}
              items={['HTML5/CSS3', 'React.js', 'Node.js', 'Firebase', 'MongoDB']}
            />
            <SkillCard 
              title="Core CS" 
              icon={Cpu}
              items={['Data Structures', 'Algorithms', 'OS', 'Computer Networks', 'Cybersecurity']}
            />
            <SkillCard 
              title="Tools" 
              icon={Layers}
              items={['Git & GitHub', 'VS Code', 'Packet Tracer', 'Postman', 'Linux']}
            />
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-4 bg-[#0d1117]">
        <div className="max-w-6xl mx-auto">
          <SectionTitle subtitle="Practical solutions built for real-world application.">Featured Projects</SectionTitle>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard 
              title="College Roll Number Management System"
              year="2026"
              icon={ShieldCheck}
              desc="A comprehensive system to automate batch-wise roll number generation and management."
              points={[
                "Dynamic generation for 2022-2025 batches",
                "Handles lateral entries & detained students",
                "Role-based dashboards for CRs"
              ]}
              tags={['HTML', 'JS', 'Firebase', 'Auth']}
            />
            <ProjectCard 
              title="Attendance Marking Portal"
              year="2025"
              icon={Database}
              desc="Digital attendance tracking system managing records for over 280 students efficiently."
              points={[
                "Section-wise data handling",
                "Status: Present, Absent, Permission",
                "Automated summary export features"
              ]}
              tags={['HTML', 'CSS', 'JS', 'Analytics']}
            />
            <ProjectCard 
              title="QR-Based Inventory Tracker"
              year="2025"
              icon={Code2}
              desc="Fast-scanning inventory management system using QR code technology for instant updates."
              points={[
                "Instant QR scanning & logging",
                "Real-time stock updates",
                "Full-stack JavaScript implementation"
              ]}
              tags={['Full-Stack', 'QR Tech', 'Scanner']}
            />
          </div>
          
          <div className="mt-16 text-center reveal-on-scroll">
             <a href="https://github.com/abhinav081105" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-8 py-3 border border-[#30363d] rounded-full hover:border-[#0A74DA] hover:text-[#0A74DA] transition-all duration-300 font-mono text-sm bg-[#161b22]">
               View more on GitHub <ExternalLink className="w-4 h-4" />
             </a>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-20 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#0A74DA]/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-5xl mx-auto relative z-10">
          <h3 className="text-2xl font-bold text-white mb-12 text-center flex items-center justify-center gap-2 reveal-on-scroll">
            <span className="text-[#0A74DA]">04.</span> <AnimatedName text="What I Offer" className="inline-block" />
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard 
              title="Full-Stack Web Dev"
              desc="Building responsive, scalable web applications from concept to deployment."
              icon={Globe}
            />
            <ServiceCard 
              title="Backend Systems"
              desc="Designing robust server-side logic and API integrations."
              icon={Server}
            />
            <ServiceCard 
              title="Database Admin"
              desc="Expert MongoDB management, schema design, and data optimization."
              icon={Database}
            />
            <ServiceCard 
              title="Academic Support"
              desc="Consultation and development support for complex engineering projects."
              icon={Terminal}
            />
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="py-24 px-4 bg-[#161b22]/30">
        <div className="max-w-3xl mx-auto">
          <SectionTitle>Experience</SectionTitle>
          <div className="space-y-8 reveal-on-scroll">
            <div className="bg-[#0d1117] p-8 rounded-lg border border-[#30363d] relative overflow-hidden group hover:border-[#0A74DA] transition-colors">
               <div className="absolute top-0 left-0 w-1 h-full bg-[#0A74DA] transition-all group-hover:w-2"></div>
               <div className="flex justify-between items-start flex-wrap gap-2 mb-4">
                 <h3 className="text-xl font-bold text-white">Hands-on Academic Developer</h3>
                 <span className="px-3 py-1 bg-[#0A74DA]/10 text-[#0A74DA] text-xs font-mono rounded-full border border-[#0A74DA]/20">2023 - Present</span>
               </div>
               
               <p className="text-gray-400 mb-6 leading-relaxed">
                 While I haven't taken formal corporate internships yet, I have dedicated my engineering years to building production-grade systems for my institution.
               </p>
               <ul className="space-y-3 text-sm text-gray-300">
                 <li className="flex gap-3 items-start">
                    <span className="text-[#0A74DA] mt-1">▹</span> 
                    <span>Deployed an Attendance Portal currently tracking <strong className="text-white">280+ students</strong> daily.</span>
                 </li>
                 <li className="flex gap-3 items-start">
                    <span className="text-[#0A74DA] mt-1">▹</span> 
                    <span>Configured complex networks using Packet Tracer simulations for lab environments.</span>
                 </li>
                 <li className="flex gap-3 items-start">
                    <span className="text-[#0A74DA] mt-1">▹</span> 
                    <span>Self-driven research in Cybersecurity protocols and Operating Systems architecture.</span>
                 </li>
               </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-4 text-center relative overflow-hidden">
        <div className="max-w-2xl mx-auto relative z-10">
          <p className="font-mono text-[#0A74DA] mb-4 reveal-on-scroll">06. <AnimatedName text="What's Next?" className="inline-block" /></p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 reveal-on-scroll"><AnimatedName text="Get In Touch" className="inline-block" /></h2>
          <p className="text-gray-400 text-lg mb-10 reveal-on-scroll">
            I'm currently looking for new opportunities and challenges. Whether you have a question, a project idea, or just want to say hi, my inbox is always open.
          </p>

          <div className="flex flex-col items-center gap-6 mb-12 reveal-on-scroll">
            <button
              onClick={() => openGmailCompose({ to: 'mantripragadaabhinav@gmail.com' })}
              className="flex items-center gap-3 text-gray-300 hover:text-[#0A74DA] transition-colors group"
            >
              <Mail className="w-5 h-5 text-[#0A74DA] group-hover:scale-110 transition-transform" />
              <span className="underline decoration-dashed">mantripragadaabhinav@gmail.com</span>
            </button>

            <div className="relative">
              <button
                onClick={() => setPhoneOptionsVisible(true)}
                className="flex items-center gap-3 text-gray-300 hover:text-[#0A74DA] transition-colors group"
                aria-haspopup="dialog"
                aria-expanded={phoneOptionsVisible}
              >
                <Phone className="w-5 h-5 text-[#0A74DA] group-hover:scale-110 transition-transform" />
                <span className="underline">+91 8185923808</span>
              </button>

              {phoneOptionsVisible && (
                <div className="fixed inset-0 z-40 flex items-center justify-center">
                  <div className="absolute inset-0 bg-black/50" onClick={() => setPhoneOptionsVisible(false)} />
                  <div className="relative bg-[#0d1117] border border-[#30363d] rounded-lg p-6 z-50 w-[90%] max-w-sm text-center">
                    <h4 className="text-white font-bold mb-3">Contact Options</h4>
                    <p className="text-gray-400 text-sm mb-4">Choose how you'd like to reach me</p>
                    <div className="flex gap-3 justify-center">
                      <button onClick={openWhatsApp} className="px-4 py-2 bg-[#0A74DA] text-white rounded hover:bg-[#0961b5]">Open WhatsApp</button>
                      <button onClick={makeCall} className="px-4 py-2 border border-[#30363d] text-white rounded hover:bg-white/5">Call</button>
                    </div>
                    <button onClick={() => setPhoneOptionsVisible(false)} className="mt-4 text-sm text-gray-400">Cancel</button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <a 
            href="mailto:mantripragadaabhinav@gmail.com"
            className="inline-block px-10 py-4 border border-[#0A74DA] text-[#0A74DA] font-mono rounded hover:bg-[#0A74DA]/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(10,116,218,0.3)] reveal-on-scroll"
          >
            Say Hello
          </a>

          {/* Functional Contact Form */}
          <form onSubmit={handleSendMessage} className="mt-16 bg-[#161b22] p-8 rounded-xl border border-[#30363d] text-left max-w-lg mx-auto transform hover:scale-[1.01] transition-transform reveal-on-scroll shadow-2xl relative overflow-hidden">
            {formStatus === 'success' && (
              <div className="absolute inset-0 bg-[#0d1117]/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-center animate-fade-in-up">
                <CheckCircle2 className="w-16 h-16 text-[#0A74DA] mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Draft Created!</h3>
                <p className="text-gray-400 max-w-xs">Check your opened email client to send the message.</p>
              </div>
            )}
            
            <h3 className="text-white font-bold mb-4">Send a Message</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      disabled={formStatus === 'submitting'}
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-[#0d1117] border border-[#30363d] rounded p-2 text-white focus:border-[#0A74DA] outline-none transition-colors focus:shadow-[0_0_10px_rgba(10,116,218,0.2)] disabled:opacity-50" 
                    />
                </div>
                <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      disabled={formStatus === 'submitting'}
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-[#0d1117] border border-[#30363d] rounded p-2 text-white focus:border-[#0A74DA] outline-none transition-colors focus:shadow-[0_0_10px_rgba(10,116,218,0.2)] disabled:opacity-50" 
                    />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Message</label>
                <textarea 
                  name="message"
                  required
                  rows="4" 
                  disabled={formStatus === 'submitting'}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-[#0d1117] border border-[#30363d] rounded p-2 text-white focus:border-[#0A74DA] outline-none transition-colors focus:shadow-[0_0_10px_rgba(10,116,218,0.2)] disabled:opacity-50"
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={formStatus === 'submitting'}
                className="w-full py-3 bg-[#0A74DA] text-white rounded font-bold hover:bg-[#0961b5] transition-colors shadow-lg hover:shadow-xl transform active:scale-95 duration-100 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {formStatus === 'submitting' ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Opening Email Client...</>
                ) : (
                  <><Send className="w-4 h-4" /> Send Message</>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 bg-[#0d1117] text-center border-t border-[#30363d] relative z-10">
        <div className="flex justify-center gap-6 mb-6">
          <a href="https://github.com/abhinav081105" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[#0A74DA] transition-colors hover:-translate-y-1 transform duration-200">
            <Github className="w-6 h-6" />
          </a>
          <a href="https://www.linkedin.com/in/abhinav-mantripragada-927a3b2a8/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[#0A74DA] transition-colors hover:-translate-y-1 transform duration-200">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="mailto:mantripragadaabhinav@gmail.com" className="text-gray-400 hover:text-[#0A74DA] transition-colors hover:-translate-y-1 transform duration-200">
            <Mail className="w-6 h-6" />
          </a>
        </div>
        <p className="text-gray-500 font-mono text-sm mb-2">Designed & Built by Abhinav Mantripragada</p>
        <p className="text-[#0A74DA] font-mono text-xs">let's build something amazing</p>
      </footer>

      {/* STYLES */}
      <style>{`\n        /* Animations */\n        @keyframes fadeInDown {\n          from { opacity: 0; transform: translateY(-20px); }\n          to { opacity: 1; transform: translateY(0); }\n        }\n        @keyframes fadeInUp {\n          from { opacity: 0; transform: translateY(20px); }\n          to { opacity: 1; transform: translateY(0); }\n        }\n        @keyframes pulse-slow {\n          0%, 100% { opacity: 0.2; }\n          50% { opacity: 0.5; }\n        }\n        .animate-fade-in-down { animation: fadeInDown 0.8s ease-out forwards; }\n        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out 0.2s forwards; opacity: 0; }\n        .animate-pulse-slow { animation: pulse-slow 4s infinite ease-in-out; }\n\n        /* Glitch Effect */\n        .glitch-wrapper { position: relative; }\n        .glitch { position: relative; display: inline-block; }\n        .glitch::before, .glitch::after {\n          content: attr(data-text);\n          position: absolute;\n          top: 0;\n          left: 0;\n          width: 100%;\n          height: 100%;\n          background: #0d1117;\n        }\n        .glitch::before {\n          left: 2px;\n          text-shadow: -1px 0 #ff00c1;\n          clip: rect(44px, 450px, 56px, 0);\n          animation: glitch-anim 5s infinite linear alternate-reverse;\n        }\n        .glitch::after {\n          left: -2px;\n          text-shadow: -1px 0 #00fff9;\n          clip: rect(44px, 450px, 56px, 0);\n          animation: glitch-anim2 5s infinite linear alternate-reverse;\n        }\n        @keyframes glitch-anim {\n          0% { clip: rect(13px, 9999px, 81px, 0); }\n          20% { clip: rect(89px, 9999px, 33px, 0); }\n          40% { clip: rect(2px, 9999px, 86px, 0); }\n          60% { clip: rect(46px, 9999px, 12px, 0); }\n          80% { clip: rect(31px, 9999px, 66px, 0); }\n          100% { clip: rect(59px, 9999px, 93px, 0); }\n        }\n        @keyframes glitch-anim2 {\n          0% { clip: rect(65px, 9999px, 4px, 0); }\n          20% { clip: rect(8px, 9999px, 78px, 0); }\n          40% { clip: rect(54px, 9999px, 19px, 0); }\n          60% { clip: rect(15px, 9999px, 39px, 0); }\n          80% { clip: rect(93px, 9999px, 11px, 0); }\n          100% { clip: rect(27px, 9999px, 53px, 0); }\n        }\n\n        /* Scroll Reveal */\n        .reveal-on-scroll {\n          opacity: 0;\n          transform: translateY(30px);\n          transition: all 0.8s cubic-bezier(0.5, 0, 0, 1);\n        }\n        .reveal-on-scroll.is-visible {\n          opacity: 1;\n          transform: translateY(0);\n        }\n\n        /* Custom scrollbar */\n        ::-webkit-scrollbar { width: 10px; }\n        ::-webkit-scrollbar-track { background: #0d1117; }\n        ::-webkit-scrollbar-thumb { background: #30363d; border-radius: 5px; }\n        ::-webkit-scrollbar-thumb:hover { background: #0A74DA; }\n        \n        /* Hide default cursor on md screens when custom cursor is active */\n        @media (min-width: 768px) {\n          .cursor-none-md {\n            cursor: none;\n          }\n          /* Re-enable default cursor for interactive elements to prevent confusion if custom cursor lags or for accessibility */\n          a, button, input, textarea {\n            cursor: pointer;\n          }\n        }\n      `}</style>
    </div>
  );
}
