// src/components/Header.tsx

import Link from 'next/link';
import Image from 'next/image';
import { navigationLinks, MenuItem, SubMenuItem } from '@/lib/navigation';
import { useState, Fragment } from 'react';
import { Disclosure, Transition } from '@headlessui/react';

// --- TYPE GUARDS (Pour aider TypeScript) ---
// Cette petite fonction permet de dire à TypeScript : "Oui, cet item a bien un sous-menu"
function hasSubmenu(item: MenuItem | SubMenuItem): item is MenuItem {
  return 'submenu' in item && Array.isArray(item.submenu) && item.submenu.length > 0;
}

// --- COMPOSANT DE MENU MOBILE RÉCURSIF ---
const MobileMenuItem = ({ item, depth = 0 }: { item: MenuItem | SubMenuItem, depth?: number }) => {
  // Calcul du décalage visuel
  const paddingLeft = depth === 0 ? 'pl-3' : depth === 1 ? 'pl-8' : 'pl-12';
  const textSize = depth === 0 ? 'text-base font-semibold' : 'text-sm font-medium';
  const textColor = depth === 0 ? 'text-slate-800' : 'text-slate-600';

  // Si pas de sous-menu, on affiche un lien simple
  if (!hasSubmenu(item)) {
    return (
      <Link 
        href={item.href} 
        className={`block ${paddingLeft} py-3 ${textSize} ${textColor} hover:bg-slate-50 hover:text-blue-600 rounded-lg transition-colors`}
      >
        {item.name}
      </Link>
    );
  }

  // Si sous-menu, on affiche un accordéon
  return (
    <Disclosure as="div" className="w-full">
      {({ open }) => (
        <>
          <Disclosure.Button className={`w-full flex justify-between items-center ${paddingLeft} py-3 ${textSize} ${textColor} hover:bg-slate-50 hover:text-blue-600 rounded-lg transition-colors`}>
            <span>{item.name}</span>
            <svg 
              className={`w-5 h-5 transition-transform duration-200 ${open ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} 
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </Disclosure.Button>
          
          <Transition
            enter="transition duration-100 ease-out"
            enterFrom="transform scale-95 opacity-0"
            enterTo="transform scale-100 opacity-100"
            leave="transition duration-75 ease-out"
            leaveFrom="transform scale-100 opacity-100"
            leaveTo="transform scale-95 opacity-0"
          >
            <Disclosure.Panel className="space-y-1 pt-1 pb-2">
              {item.submenu?.map((subItem) => (
                <MobileMenuItem key={subItem.name} item={subItem} depth={depth + 1} />
              ))}
            </Disclosure.Panel>
          </Transition>
        </>
      )}
    </Disclosure>
  );
};


// --- COMPOSANT HEADER PRINCIPAL ---
const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-slate-100 font-sans">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
        
        {/* --- LOGO --- */}
        <Link href="/" className="relative h-12 w-48 shrink-0 group">
          <Image 
            src="/images/logo/logo-v4.png" 
            alt="Logo DGT-RC" 
            fill
            className="object-contain object-left transition-transform duration-300 group-hover:scale-105"
            priority
          />
        </Link>

        {/* --- MENU DESKTOP (LG+) --- */}
        <div className="hidden lg:flex items-center gap-8">
          {navigationLinks.map((link) => (
            <div key={link.name} className="relative group h-20 flex items-center">
              <Link 
                href={link.href} 
                className="flex items-center text-sm font-semibold text-slate-700 group-hover:text-blue-600 transition-colors uppercase tracking-wide"
              >
                {link.name}
                {link.submenu && (
                  <svg className="w-4 h-4 ml-1 text-slate-400 group-hover:text-blue-600 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </Link>
              
              {/* Dropdown Niveau 1 */}
              {link.submenu && (
                <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform -translate-y-2 group-hover:translate-y-0 w-64">
                  <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-3">
                    {link.submenu.map((sublink) => (
                      <div key={sublink.name} className="relative group/sub">
                        <Link 
                          href={sublink.href} 
                          className="flex items-center justify-between px-6 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                        >
                          <span>{sublink.name}</span>
                          {'submenu' in sublink && sublink.submenu && (
                            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          )}
                        </Link>

                        {/* Dropdown Niveau 2 */}
                        {'submenu' in sublink && sublink.submenu && (
                          <div className="absolute top-0 left-full pl-2 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-200 transform -translate-x-2 group-hover/sub:translate-x-0 w-64">
                            <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-3">
                              {sublink.submenu.map((item) => (
                                <Link 
                                  key={item.name} 
                                  href={item.href}
                                  className="block px-6 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors"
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

          <Link href="/souscrire/entreprises" className="bg-linear-to-r from-orange-500 to-red-500 text-white text-sm font-bold py-3 px-6 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300">
            SOUSCRIRE
          </Link>
        </div>

        {/* --- BOUTON HAMBURGER (MOBILE) --- */}
        <button 
          className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Ouvrir le menu"
        >
          {mobileMenuOpen ? (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
             <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>

        {/* --- MENU MOBILE (OVERLAY) --- */}
        <Transition
          show={mobileMenuOpen}
          as={Fragment}
          enter="transition ease-out duration-200"
          enterFrom="opacity-0 -translate-y-2"
          enterTo="opacity-100 translate-y-0"
          leave="transition ease-in duration-150"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 -translate-y-2"
        >
          <div className="absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-2xl lg:hidden max-h-[85vh] overflow-y-auto">
            <div className="p-4 space-y-2">
              {navigationLinks.map((link) => (
                <div key={link.name} className="border-b border-slate-50 last:border-0 pb-1 mb-1">
                   <MobileMenuItem item={link} />
                </div>
              ))}

              <div className="pt-6 pb-4">
                <Link 
                    href="/souscrire/entreprises" 
                    className="block w-full text-center bg-linear-to-r from-orange-500 to-red-500 text-white font-bold py-4 rounded-xl hover:shadow-md transition-all"
                    onClick={() => setMobileMenuOpen(false)}
                >
                  SOUSCRIRE MAINTENANT
                </Link>
              </div>
            </div>
          </div>
        </Transition>

      </nav>
    </header>
  );
};

export default Header;