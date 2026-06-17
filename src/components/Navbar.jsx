import { Link, useLocation } from 'wouter';
import {
  BookOpen,
  Home,
  PlusCircle,
  Heart,
  BarChart2,
  Moon,
  Sun,
  User,
  Mail,
  Calendar,
  ChevronDown,
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { DEFAULT_AVATAR } from '../utils/profile';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/add-book', label: 'Add Book', icon: PlusCircle },
  { href: '/favorites', label: 'Favorites', icon: Heart },
  { href: '/dashboard', label: 'Dashboard', icon: BarChart2 },
];

export default function Navbar({ profile }) {
  const [location] = useLocation();
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem('dark_mode');
    if (stored !== null) return stored === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('dark_mode', String(dark));
  }, [dark]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const avatarSrc = profile?.avatar || DEFAULT_AVATAR;

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight"
        >
          <BookOpen className="w-6 h-6" />
          <span>BookShelf</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                location === href
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDark((d) => !d)}
            className="p-2 rounded-lg text-muted-foreground hover:bg-accent transition-colors"
          >
            {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setProfileOpen((o) => !o)}
              className="flex items-center gap-1.5 p-1 rounded-xl border-2 border-transparent hover:border-primary/40 transition-all"
            >
              <img
                src={avatarSrc}
                alt={profile?.name || 'Guest'}
                className="w-8 h-8 rounded-lg bg-muted object-cover"
              />
              {profile && (
                <span className="hidden sm:block text-sm font-medium text-foreground max-w-[80px] truncate">
                  {profile.name}
                </span>
              )}
              <ChevronDown
                className={`w-3.5 h-3.5 text-muted-foreground transition-transform ${
                  profileOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-card border border-border rounded-2xl shadow-xl overflow-hidden z-50">
                {profile ? (
                  <>
                    <div className="p-4 border-b border-border bg-gradient-to-br from-primary/10 to-transparent">
                      <div className="flex items-center gap-3">
                        <img
                          src={profile.avatar}
                          alt={profile.name}
                          className="w-12 h-12 rounded-xl border-2 border-primary/30 bg-muted"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-foreground truncate">
                            {profile.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {profile.gender === 'female' ? '👧 Girl' : '👦 Boy'}
                            {profile.age ? ` · ${profile.age} yrs` : ''}
                          </p>
                        </div>
                      </div>
                      {profile.email && (
                        <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
                          <Mail className="w-3 h-3" />
                          <span className="truncate">{profile.email}</span>
                        </div>
                      )}
                      {profile.age && (
                        <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          <span>{profile.age} years old</span>
                        </div>
                      )}
                    </div>
                    <div className="p-2">
                      <Link
                        href="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-foreground hover:bg-accent rounded-xl transition-colors"
                      >
                        <User className="w-4 h-4 text-muted-foreground" />
                        View Profile
                      </Link>
                    </div>
                  </>
                ) : (
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={DEFAULT_AVATAR}
                        alt="Guest"
                        className="w-10 h-10 rounded-xl bg-muted"
                      />
                      <div>
                        <p className="font-semibold text-foreground">
                          Guest User
                        </p>
                        <p className="text-xs text-muted-foreground">
                          No profile yet
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center justify-center gap-2 w-full px-3 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity"
                    >
                      <User className="w-4 h-4" />
                      Set Up Profile
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:bg-accent"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 py-2 flex flex-col gap-1">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                location === href
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
          <Link
            href="/profile"
            onClick={() => setMenuOpen(false)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              location === '/profile'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent'
            }`}
          >
            <User className="w-4 h-4" />
            Profile
          </Link>
        </div>
      )}
    </nav>
  );
}
