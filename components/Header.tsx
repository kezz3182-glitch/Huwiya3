"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinkStyle = (path: string) =>
    pathname === path ? { ...linkStyle, borderBottom: "2px solid #111", paddingBottom:"4px" } : linkStyle;

  return (
    <header style={headerStyle}>
      <Link href="/" style={logoStyle}>Huwiya</Link>

      <nav style={navStyle} className="desktop-nav">
        <Link href="/" style={navLinkStyle("/")}>Home</Link>
        <Link href="/#products" style={linkStyle}>Products</Link>
        <Link href="/#about" style={linkStyle}>About</Link>
        <Link href="/cart" style={linkStyle}>Cart 🛒</Link>
      </nav>

      <button onClick={()=>setOpen(!open)} style={menuButton} className="menu-btn">☰</button>

      {open && (
        <div style={mobileMenu}>
          <Link onClick={()=>setOpen(false)} href="/" style={navLinkStyle("/")}>Home</Link>
          <Link onClick={()=>setOpen(false)} href="/#products" style={linkStyle}>Products</Link>
          <Link onClick={()=>setOpen(false)} href="/#about" style={linkStyle}>About</Link>
          <Link onClick={()=>setOpen(false)} href="/cart" style={linkStyle}>Cart 🛒</Link>
        </div>
      )}
    </header>
  );
}

/* Styles */
const headerStyle: React.CSSProperties = {
  position: "sticky",
  top: 0,
  zIndex: 1000,
  background: "#fff",
  padding:"20px",
  display:"flex",
  justifyContent:"space-between",
  alignItems:"center",
  borderBottom:"1px solid #e5e5e5"
};

const logoStyle: React.CSSProperties = {
  fontSize:"24px",
  fontWeight:700,
  textDecoration:"none",
  color:"#111"
};

const navStyle: React.CSSProperties = { display:"flex", gap:"24px" };
const linkStyle: React.CSSProperties = { textDecoration:"none", color:"#111", fontWeight:500, transition:"opacity 0.3s ease" };
const menuButton: React.CSSProperties = { display:"none", fontSize:"26px", background:"none", border:"none", cursor:"pointer" };
const mobileMenu: React.CSSProperties = { position:"absolute", top:"72px", right:"20px", background:"#fff", border:"1px solid #e5e5e5", borderRadius:"14px", padding:"20px", display:"flex", flexDirection:"column", gap:"16px" };