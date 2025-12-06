
import Navbar from '../../components/Navbar';
import Link from 'next/link';

export default function About() {
  return (
    <>
    <Navbar />
    <main style={{minHeight: '100vh', padding: '4rem 2rem'}}>      <div style={{maxWidth: '900px', margin: '0 auto'}}>        <h1 style={{fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '2rem', textAlign: 'center'}}>About Welcome to Hi</h1>
        <p style={{fontSize: '1.3rem', lineHeight: '1.8', opacity: 0.9, marginBottom: '2rem'}}>We are dedicated to providing exceptional service and innovative solutions. Our team works tirelessly to ensure your success.</p>
        <p style={{fontSize: '1.3rem', lineHeight: '1.8', opacity: 0.9, marginBottom: '3rem'}}>With years of experience and a passion for excellence, we've helped countless clients achieve their goals.</p>
        <div style={{textAlign: 'center'}}>          <Link href="/contact" style={{padding: '1rem 2.5rem', fontSize: '1.1rem', fontWeight: 'bold', borderRadius: '8px', background: '#6366f1', color: 'white', textDecoration: 'none', display: 'inline-block'}}>Get In Touch</Link>
        </div>
      </div>
    </main>
    </>
  );
}
