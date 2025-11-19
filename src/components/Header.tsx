// src/components/Header.tsx

import Link from 'next/link';
import Image from 'next/image';
import { navigationLinks } from '@/lib/navigation';
import { useState } from 'react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/">
          <div className="relative h-16 w-52 group cursor-pointer">
            <Image 
              src="/images/logo/logo-v4.png"
              alt="Logo DGT-RC" 
              fill
              className="transition-transform duration-300 group-hover:scale-105"
              priority
              style={{ objectFit: "contain" }}
            />
          </div>
        </Link>
          {/* Menu Principal (Desktop) */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigationLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link 
                  href={link.href} 
                  className="text-gray-700 hover:text-blue-600 py-2 transition-colors duration-200 font-medium flex items-center"
                >
                  {link.name}
                  {link.submenu && (
                    <svg className="w-4 h-4 ml-1 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </Link>
                
                {/* Premier niveau de sous-menu */}
                {link.submenu && (
                  <div className="absolute top-full left-0 bg-white shadow-xl rounded-2xl p-4 w-64
                                  opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                                  transition-all duration-300 transform -translate-y-2 group-hover:translate-y-0">
                    <div className="space-y-1">
                      {link.submenu.map((sublink) => (
                        <div key={sublink.name} className="relative group/sub">
                          <Link 
                            href={sublink.href} 
                            className="flex justify-between items-center text-gray-700 hover:bg-blue-50 p-3 rounded-xl transition-all duration-200"
                          >
                            <span className="font-medium">{sublink.name}</span>
                            {'submenu' in sublink && sublink.submenu && (
                              <svg className="w-4 h-4 text-gray-400 transition-transform group-hover/sub:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            )}
                          </Link>
                          
                          {/* Deuxième niveau de sous-menu */}
                          {'submenu' in sublink && sublink.submenu && (
                            <div className="absolute top-0 left-full bg-white shadow-xl rounded-2xl p-4 w-64
                                            opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible 
                                            transition-all duration-300 transform -translate-x-2 group-hover/sub:translate-x-0">
                              <div className="space-y-1">
                                {sublink.submenu.map((item) => (
                                  <Link 
                                    key={item.name} 
                                    href={item.href}
                                    className="block text-gray-700 hover:bg-blue-50 p-3 rounded-xl transition-colors duration-200"
                                  >
                                    {item.name}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Boutons d'action */}
          <div className="hidden lg:flex items-center space-x-4">
            <button className="bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
              SOUSCRIRE
            </button>
          </div>

          {/* Bouton Menu Mobile */}
          <button 
            className="lg:hidden p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 bg-white border border-gray-200 rounded-2xl shadow-xl p-4">
            <div className="space-y-2">
              {navigationLinks.map((link) => (
                <div key={link.name} className="border-b border-gray-100 last:border-b-0">
                  <Link 
                    href={link.href}
                    className="block py-3 text-gray-700 hover:text-blue-600 font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </div>
              ))}
              <div className="pt-4">
                <button className="w-full bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-200">
                  SOUSCRIRE
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;