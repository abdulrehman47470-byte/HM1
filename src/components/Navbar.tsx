import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, WAITLIST_PATH } from '@/const';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu when the route changes — adjusted during render
  // (rather than in an effect) so it can't fire a redundant extra render.
  const [lastPathname, setLastPathname] = useState(location.pathname);
  if (location.pathname !== lastPathname) {
    setLastPathname(location.pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    let queued = false;
    const handleScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        setIsScrolled(window.scrollY > 60);
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-mosaic-cream/90 backdrop-blur-md border-b border-mosaic-purple/10'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3.5 group shrink-0">
              <img
                src="/images/logo-mark.png"
                alt="The Human Mosaic"
                width={56}
                height={56}
                className="w-11 h-11 md:w-14 md:h-14 rounded-full object-cover shadow-sm shadow-mosaic-purple/10 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg md:text-xl font-semibold tracking-tight text-mosaic-purple whitespace-nowrap">
                  The Human Mosaic
                </span>
                <span className="hidden sm:block text-[10px] font-medium tracking-[0.2em] uppercase text-mosaic-orange mt-1">
                  Every Piece Matters
                </span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm font-medium tracking-wide transition-colors duration-300 ${
                    location.pathname === link.href
                      ? 'text-mosaic-orange'
                      : 'text-mosaic-charcoal/70 hover:text-mosaic-purple'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-4">
              <Link
                to={WAITLIST_PATH}
                className="hidden md:flex items-center gap-2 bg-mosaic-purple hover:bg-mosaic-purple-dark text-white px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-105"
              >
                Join the Waitlist
              </Link>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden text-mosaic-purple p-2"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-mosaic-cream/98 backdrop-blur-lg transition-all duration-500 lg:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="font-display text-3xl font-semibold text-mosaic-purple hover:text-mosaic-orange transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to={WAITLIST_PATH}
            className="mt-4 bg-mosaic-purple text-white px-8 py-4 rounded-full font-display text-lg font-semibold tracking-wide hover:bg-mosaic-purple-dark transition-colors"
          >
            Join the Waitlist
          </Link>
        </div>
      </div>
    </>
  );
}
