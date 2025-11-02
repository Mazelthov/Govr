'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { href: '/obligations', label: 'Obligations' },
  { href: '/nouvelle-operation', label: 'Nouvelle opération' },
  { href: '/profil', label: 'Profil' },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white/[0.03] border-r border-slate-muted/10 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-muted/10">
        <h1 className="text-2xl font-bold text-slate-light">Govr</h1>
        <p className="text-xs text-slate-muted mt-1">Gestion juridique</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-accent/20 text-accent border-l-2 border-accent'
                      : 'text-slate-muted hover:text-slate-light hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-muted/10">
        <p className="text-xs text-slate-muted text-center">
          MVP Version 1.0
        </p>
      </div>
    </aside>
  );
};

