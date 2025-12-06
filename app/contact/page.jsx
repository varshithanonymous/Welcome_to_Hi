
'use client';
import { useState } from 'react';
import Navbar from '../../components/Navbar';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };
  
  return (
    <>
    <Navbar />
    <main style={{minHeight: '100vh', padding: '4rem 2rem'}}>      <div style={{maxWidth: '800px', margin: '0 auto'}}>        <h1 style={{fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center'}}>Contact Us</h1>
        <p style={{textAlign: 'center', fontSize: '1.2rem', opacity: 0.8, marginBottom: '3rem'}}>We'd love to hear from you</p>
        
        <div style={{background: '#1e293b', padding: '3rem', borderRadius: '16px', border: '1px solid #334155'}}>          <form onSubmit={handleSubmit}>
            
              <div style={{marginBottom: '1rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 'bold'}}>Name *</label>
                <input type="text" name="name" required placeholder="Your name" style={{width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #334155', background: '#1e293b', color: '#f1f5f9'}} />
              </div>

              <div style={{marginBottom: '1rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 'bold'}}>Email *</label>
                <input type="email" name="email" required placeholder="email@example.com" style={{width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #334155', background: '#1e293b', color: '#f1f5f9'}} />
              </div>

              <div style={{marginBottom: '1rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 'bold'}}>Message</label>
                <textarea name="message"  placeholder="Your message" rows="4" style={{width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #334155', background: '#1e293b', color: '#f1f5f9'}}></textarea>
              </div>
            
            {submitted && (
              <div style={{padding: '1rem', background: '#6366f1', borderRadius: '8px', textAlign: 'center', marginBottom: '1rem', fontWeight: 'bold'}}>              Message sent successfully! We'll get back to you soon.
              </div>
            )}
            
            <button type="submit" style={{width: '100%', padding: '1rem', fontSize: '1.1rem', fontWeight: 'bold', borderRadius: '8px', border: 'none', background: '#6366f1', color: 'white', cursor: 'pointer', marginTop: '1rem', transition: 'all 0.3s'}} onMouseOver={{(e) => e.target.style.transform = 'translateY(-2px)'}} onMouseOut={{(e) => e.target.style.transform = 'translateY(0)'}}>Send Message</button>
          </form>
        </div>
      </div>
    </main>
    </>
  );
}
