
'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav style={{position: 'sticky', top: 0, zIndex: 50, background: 'rgba(15, 23, 42, 0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #334155', padding: '1rem 2rem'}}>      <div style={{maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <Link href="/" style={{fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textDecoration: 'none'}}>Welcome to Hi</Link>
        
        <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
          <Link href="/home" style={{{padding: "0.5rem 1rem", color: "#f1f5f9", textDecoration: "none", borderRadius: "6px", transition: "all 0.3s"}}} onMouseOver={{{(e) => e.target.style.background = "#6366f1"}}} onMouseOut={{{(e) => e.target.style.background = "transparent"}}}>Home</Link>
          <Link href="/about" style={{{padding: "0.5rem 1rem", color: "#f1f5f9", textDecoration: "none", borderRadius: "6px", transition: "all 0.3s"}}} onMouseOver={{{(e) => e.target.style.background = "#6366f1"}}} onMouseOut={{{(e) => e.target.style.background = "transparent"}}}>About</Link>
          <Link href="/features" style={{{padding: "0.5rem 1rem", color: "#f1f5f9", textDecoration: "none", borderRadius: "6px", transition: "all 0.3s"}}} onMouseOver={{{(e) => e.target.style.background = "#6366f1"}}} onMouseOut={{{(e) => e.target.style.background = "transparent"}}}>Features</Link>
          <Link href="/testimonials" style={{{padding: "0.5rem 1rem", color: "#f1f5f9", textDecoration: "none", borderRadius: "6px", transition: "all 0.3s"}}} onMouseOver={{{(e) => e.target.style.background = "#6366f1"}}} onMouseOut={{{(e) => e.target.style.background = "transparent"}}}>Testimonials</Link>
          <Link href="/faq" style={{{padding: "0.5rem 1rem", color: "#f1f5f9", textDecoration: "none", borderRadius: "6px", transition: "all 0.3s"}}} onMouseOver={{{(e) => e.target.style.background = "#6366f1"}}} onMouseOut={{{(e) => e.target.style.background = "transparent"}}}>FAQ</Link>
          <Link href="/login" style={{padding: '0.5rem 1.5rem', border: '1px solid #6366f1', borderRadius: '6px', color: '#6366f1', textDecoration: 'none', transition: 'all 0.3s'}} onMouseOver={{(e) => { e.target.style.background = '#6366f1'; e.target.style.color = 'white'; }}} onMouseOut={{(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#6366f1'; }}}>Login</Link>
          <Link href="/signup" style={{padding: '0.5rem 1.5rem', background: '#6366f1', borderRadius: '6px', color: 'white', textDecoration: 'none', fontWeight: 'bold', transition: 'all 0.3s'}} onMouseOver={{(e) => e.target.style.transform = 'scale(1.05)'}} onMouseOut={{(e) => e.target.style.transform = 'scale(1)'}}>Sign Up</Link>
        </div>
      </div>
    </nav>
  );
}
