'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AppLogo, AppStoreBadge } from './AppLogo';
import clsx from 'clsx';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/85 backdrop-blur-md border-b border-gray-100/80 shadow-sm py-2.5' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className={clsx('max-w-7xl', 'mx-auto', 'px-4', 'sm:px-8', 'flex', 'justify-between', 'items-center', 'relative')}>
        {/* Left: Logo & Brand Name */}
        <Link href="/" className={clsx('flex', 'items-center', 'space-x-2', 'group', 'shrink-0', 'z-10')}>
          <AppLogo size="header" showText={true} />
        </Link>

        {/* Center: Clean Nav Links (Strictly Centered) */}
        <nav className={clsx('hidden', 'lg:flex', 'items-center', 'space-x-8', 'absolute', 'left-1/2', '-translate-x-1/2', 'z-10')}>
          <Link 
            href="/" 
            className={`text-sm font-medium transition-colors hover:text-brand-500 ${
              pathname === '/' ? 'text-gray-900 font-semibold' : 'text-gray-600'
            }`}
          >
            Home
          </Link>
          <Link 
            href="/features" 
            className={`text-sm font-medium transition-colors hover:text-brand-500 ${
              pathname === '/features' ? 'text-gray-900 font-semibold' : 'text-gray-600'
            }`}
          >
            Features
          </Link>
          <Link 
            href="/showcase" 
            className={`text-sm font-medium transition-colors hover:text-brand-500 ${
              pathname === '/showcase' ? 'text-gray-900 font-semibold' : 'text-gray-600'
            }`}
          >
            Showcase
          </Link>
          {/* <Link 
            href="/mockups" 
            className={`text-sm font-medium transition-colors hover:text-brand-500 ${
              pathname === '/mockups' ? 'text-gray-900 font-semibold' : 'text-gray-600'
            }`}
          >
            Mockups
          </Link> */}
          <Link 
            href="/about" 
            className={`text-sm font-medium transition-colors hover:text-brand-500 ${
              pathname === '/about' ? 'text-gray-900 font-semibold' : 'text-gray-600'
            }`}
          >
            About
          </Link>
          <Link 
            href="/contact" 
            className={`text-sm font-medium transition-colors hover:text-brand-500 ${
              pathname === '/contact' ? 'text-gray-900 font-semibold' : 'text-gray-600'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right: App Store & Play Store Badges */}
        <div className={clsx('flex', 'items-center')}>
          <AppStoreBadge compact={true} />
        </div>
      </div>
    </header>
  );
};

export default Header;
