
import Navbar from '../components/Navbar';
import Link from 'next/link';

export default function Home() {
  return (
    <>
    <Navbar />
    <main style={{minHeight: '100vh'}}>
      <section style={{textAlign: 'center', padding: '8rem 2rem', minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(236, 72, 153, 0.1))'}}>
        <div style={{maxWidth: '900px'}} className="fade-in">
          <h1 style={{fontSize: '4rem', fontWeight: 'bold', marginBottom: '1.5rem', background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Welcome to Welcome to Hi</h1>
          <p style={{fontSize: '1.5rem', opacity: 0.9, marginBottom: '2rem'}}>Your gateway to simplicity and connection</p>
          <div style={{display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap'}}>
            <Link href="/signup" style={{padding: '1rem 2rem', fontSize: '1.1rem', fontWeight: 'bold', borderRadius: '10px', border: 'none', background: '#6366f1', color: 'white', textDecoration: 'none', display: 'inline-block', transition: 'all 0.3s'}} onMouseOver={{(e) => e.target.style.transform = 'scale(1.05)'}} onMouseOut={{(e) => e.target.style.transform = 'scale(1)'}}>Get Started</Link>
            <Link href="/about" style={{padding: '1rem 2rem', fontSize: '1.1rem', fontWeight: 'bold', borderRadius: '10px', border: '2px solid #6366f1', background: 'transparent', color: '#6366f1', textDecoration: 'none', display: 'inline-block', transition: 'all 0.3s'}} onMouseOver={{(e) => { e.target.style.background = '#6366f1'; e.target.style.color = 'white'; }}} onMouseOut={{(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#6366f1'; }}}>Learn More</Link>
          </div>
        </div>
      </section>

      <section style={{padding: '4rem 2rem', background: '#1e293b'}}>
        <h2 style={{fontSize: '3rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '4rem'}}>Why Choose Us</h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto'}}>
          <div style={{padding: '2rem', background: '#0f172a', borderRadius: '12px', border: '1px solid #334155', transition: 'all 0.3s'}} onMouseOver={{(e) => e.currentTarget.style.transform = 'translateY(-5px)'}} onMouseOut={{(e) => e.currentTarget.style.transform = 'translateY(0)'}}>            <div style={{fontSize: '3rem', marginBottom: '1rem'}}>⚡</div>
            <h3 style={{fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem'}}>Lightning Fast</h3>
            <p style={{opacity: 0.8}}>Experience blazing-fast performance</p>
          </div>
          <div style={{padding: '2rem', background: '#0f172a', borderRadius: '12px', border: '1px solid #334155', transition: 'all 0.3s'}} onMouseOver={{(e) => e.currentTarget.style.transform = 'translateY(-5px)'}} onMouseOut={{(e) => e.currentTarget.style.transform = 'translateY(0)'}}>            <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🛡️</div>
            <h3 style={{fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem'}}>Secure</h3>
            <p style={{opacity: 0.8}}>Bank-level security for your data</p>
          </div>
          <div style={{padding: '2rem', background: '#0f172a', borderRadius: '12px', border: '1px solid #334155', transition: 'all 0.3s'}} onMouseOver={{(e) => e.currentTarget.style.transform = 'translateY(-5px)'}} onMouseOut={{(e) => e.currentTarget.style.transform = 'translateY(0)'}}>            <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📱</div>
            <h3 style={{fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem'}}>Mobile Ready</h3>
            <p style={{opacity: 0.8}}>Perfect on any device</p>
          </div>
        </div>
      </section>

      <section style={{padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto'}}>
        <h2 style={{fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '2rem'}}>Contact Us</h2>
        <form style={{background: '#1e293b', padding: '2rem', borderRadius: '12px', border: '1px solid #334155'}}>
          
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
          <button type="submit" style={{width: '100%', padding: '1rem', fontSize: '1.1rem', fontWeight: 'bold', borderRadius: '8px', border: 'none', background: '#6366f1', color: 'white', cursor: 'pointer', marginTop: '1rem'}}>Submit</button>
        </form>
      </section>

      <footer style={{padding: '3rem 2rem', textAlign: 'center', borderTop: '1px solid #334155', background: '#1e293b'}}>
        <p style={{opacity: 0.7, fontSize: '1.1rem'}}>© 2024 Welcome to Hi • Built with AI</p>
      </footer>
    </main>
    </>
  );
}
