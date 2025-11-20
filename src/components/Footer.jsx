import React from 'react';
import '../App.css';

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p>© {new Date().getFullYear()} Shriyash Company</p>
      </div>
    </footer>
  );
}
