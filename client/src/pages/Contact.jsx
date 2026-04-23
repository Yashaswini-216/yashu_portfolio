import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="contact-page">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="section-title">Let's Connect</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', marginBottom: '4rem', maxWidth: '600px' }}>
          Have a project in mind or want to discuss cloud strategies? Feel free to reach out.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '4rem' }}>
          <div className="glass-card" style={{ minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600' }}>Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Enter your name"
                      style={{
                        padding: '1rem',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--border)',
                        borderRadius: '12px',
                        color: 'white',
                        outline: 'none',
                        width: '100%',
                        transition: 'border-color 0.3s ease'
                      }} 
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600' }}>Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="Enter your email"
                      style={{
                        padding: '1rem',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--border)',
                        borderRadius: '12px',
                        color: 'white',
                        outline: 'none',
                        width: '100%'
                      }} 
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600' }}>Message</label>
                    <textarea 
                      required
                      rows="4" 
                      placeholder="Describe your project"
                      style={{
                        padding: '1rem',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--border)',
                        borderRadius: '12px',
                        color: 'white',
                        outline: 'none',
                        resize: 'none',
                        width: '100%'
                      }}
                    ></textarea>
                  </div>
                  <button 
                    disabled={loading}
                    type="submit" 
                    className="btn-primary" 
                    style={{ 
                      marginTop: '1rem', 
                      justifyContent: 'center',
                      opacity: loading ? 0.7 : 1,
                      cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {loading ? 'Sending...' : 'Send Message'} <Send size={18} />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ 
                    flex: 1, 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    textAlign: 'center' 
                  }}
                >
                  <CheckCircle size={64} color="var(--accent)" style={{ marginBottom: '1.5rem' }} />
                  <h2 style={{ marginBottom: '1rem' }}>Message Sent!</h2>
                  <p style={{ color: 'var(--text-muted)' }}>
                    Thank you for reaching out, Yashaswini will get back to you shortly.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    style={{ 
                      marginTop: '2rem', 
                      background: 'none', 
                      border: '1px solid var(--border)', 
                      color: 'var(--accent)',
                      padding: '0.5rem 1.5rem',
                      borderRadius: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="glass-card" style={{ padding: '2.5rem' }}>
              <Mail size={24} color="var(--accent)" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>Direct Email</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>yashaswini@portfolio.com</p>
            </div>
            <div className="glass-card" style={{ padding: '2.5rem' }}>
              <MessageSquare size={24} color="var(--accent)" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>Social Media</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>@yashaswini_tech</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
