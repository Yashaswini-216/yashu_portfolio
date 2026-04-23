import { motion } from 'framer-motion';
import { ExternalLink, Terminal, Layers, Cloud, Gamepad2 } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Peer to Peer Learning Platform",
      category: "Software Development",
      description: "A collaborative ecosystem designed to connect learners globally. Implementing distributed systems logic to facilitate direct knowledge exchange without central intermediaries.",
      icon: <Layers size={32} />,
      tech: ["React", "WebRTC", "Node.js"],
      accent: "#6366f1"
    },
    {
      title: "Cloud Resource Optimisation",
      category: "Cloud Engineering",
      description: "An advanced analysis engine that monitors cloud consumption and identifies opportunities for efficiency. Reduced infrastructure costs significantly.",
      icon: <Cloud size={32} />,
      tech: ["AWS", "Terraform", "Python"],
      accent: "#10b981"
    },
    {
      title: "Psychometric IQ Games",
      category: "Interactive Tech",
      description: "A suite of brain-training games developed to test and improve cognitive performance. Features real-time tracking and adaptive difficulty.",
      icon: <Gamepad2 size={32} />,
      tech: ["JS", "Phaser", "Firebase"],
      accent: "#f59e0b"
    }
  ];

  return (
    <div className="projects-page">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="section-title">Case Studies</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', marginBottom: '4rem', maxWidth: '600px' }}>
          Deep dive into the technical challenges I've solved through code.
        </p>

        <div style={{ display: 'grid', gap: '3rem' }}>
          {projects.map((project, index) => (
            <div key={index} className="glass-card" style={{ display: 'flex', gap: '3rem', alignItems: 'center' }}>
              <div style={{
                width: '100px',
                height: '100px',
                background: project.accent,
                borderRadius: '2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                flexShrink: 0
              }}>
                {project.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h2 style={{ fontSize: '1.75rem' }}>{project.title}</h2>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <a href="#" style={{ color: 'var(--text-muted)' }}><Terminal size={20} /></a>
                    <a href="#" style={{ color: 'var(--text-muted)' }}><ExternalLink size={20} /></a>
                  </div>
                </div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{project.description}</p>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {project.tech.map(t => (
                    <span key={t} style={{
                      padding: '0.4rem 0.8rem',
                      background: 'rgba(255,255,255,0.05)',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      border: '1px solid var(--border)'
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Projects;
