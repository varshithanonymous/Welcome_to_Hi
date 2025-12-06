
import Navbar from '../../components/Navbar';
import Link from 'next/link';

export default function Services() {
  return (
    <>
    <Navbar />
    <main style={{minHeight: '100vh', padding: '4rem 2rem'}}>      <div style={{maxWidth: '1200px', margin: '0 auto'}}>        <h1 style={{fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '3rem', textAlign: 'center'}}>Our Services</h1>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>          <div style={{padding: '2.5rem', background: '#1e293b', borderRadius: '12px', border: '1px solid #334155'}}>            <h3 style={{fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem'}}>Consulting</h3>
            <p style={{opacity: 0.8, lineHeight: '1.6', marginBottom: '1.5rem'}}>Expert guidance to help you make the right decisions for your business.</p>
            <Link href="/contact" style={{color: '#6366f1', fontWeight: 'bold', textDecoration: 'none'}}>Learn More →</Link>
          </div>
          <div style={{padding: '2.5rem', background: '#1e293b', borderRadius: '12px', border: '1px solid #334155'}}>            <h3 style={{fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem'}}>Development</h3>
            <p style={{opacity: 0.8, lineHeight: '1.6', marginBottom: '1.5rem'}}>Custom solutions built with cutting-edge technology and best practices.</p>
            <Link href="/contact" style={{color: '#6366f1', fontWeight: 'bold', textDecoration: 'none'}}>Learn More →</Link>
          </div>
          <div style={{padding: '2.5rem', background: '#1e293b', borderRadius: '12px', border: '1px solid #334155'}}>            <h3 style={{fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem'}}>Support</h3>
            <p style={{opacity: 0.8, lineHeight: '1.6', marginBottom: '1.5rem'}}>24/7 dedicated support to ensure your success every step of the way.</p>
            <Link href="/contact" style={{color: '#6366f1', fontWeight: 'bold', textDecoration: 'none'}}>Learn More →</Link>
          </div>
        </div>
      </div>
    </main>
    </>
  );
}
