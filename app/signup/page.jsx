
'use client';
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Signup functionality - integrate with your backend');
  };
  
  return (
    <>
    <Navbar />
    <main style={{minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem'}}>      <div style={{maxWidth: '450px', width: '100%', background: '#1e293b', padding: '3rem', borderRadius: '16px', border: '1px solid #334155'}}>        <h1 style={{fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem', textAlign: 'center'}}>Create Account</h1>
        <p style={{textAlign: 'center', opacity: 0.7, marginBottom: '2rem'}}>Start your journey today</p>
        
        <form onSubmit={handleSubmit}>
          <div style={{marginBottom: '1.5rem'}}>            <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600'}}>Full Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="John Doe" style={{width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #334155', background: '#0f172a', color: '#f1f5f9', fontSize: '1rem'}} />
          </div>
          
          <div style={{marginBottom: '1.5rem'}}>            <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600'}}>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="your@email.com" style={{width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #334155', background: '#0f172a', color: '#f1f5f9', fontSize: '1rem'}} />
          </div>
          
          <div style={{marginBottom: '1.5rem'}}>            <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600'}}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" style={{width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #334155', background: '#0f172a', color: '#f1f5f9', fontSize: '1rem'}} />
          </div>
          
          <button type="submit" style={{width: '100%', padding: '1rem', fontSize: '1.1rem', fontWeight: 'bold', borderRadius: '8px', border: 'none', background: '#6366f1', color: 'white', cursor: 'pointer', marginTop: '1rem', transition: 'all 0.3'}} onMouseOver={{(e) => e.target.style.opacity = '0.9'}} onMouseOut={{(e) => e.target.style.opacity = '1'}}>Create Account</button>
        </form>
        
        <p style={{textAlign: 'center', marginTop: '2rem', opacity: 0.7}}>Already have an account? <Link href="/login" style={{color: '#6366f1', textDecoration: 'none', fontWeight: 'bold'}}>Login</Link></p>
      </div>
    </main>
    </>
  );
}
