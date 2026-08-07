import { Link } from 'react-router';
import { Mail, Phone, ArrowRight, Instagram, Facebook, Linkedin, X as XIcon } from 'lucide-react';
import { NAV_LINKS, CONTACT_EMAIL, CONTACT_PHONE, SOCIAL_LINKS, WAITLIST_PATH } from '@/const';

const socialIcons: Record<string, typeof Instagram> = {
  Instagram,
  Facebook,
  LinkedIn: Linkedin,
  X: XIcon,
};

export default function Footer() {
  return (
    <footer className="bg-mosaic-purple text-white">
      {/* CTA Banner */}
      <div className="w-full px-6 lg:px-12 py-20 border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-semibold mb-6">
            Every mosaic starts with a founding piece.
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            Join the waitlist today and be counted among the founding members shaping what The Human Mosaic becomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={WAITLIST_PATH}
              className="inline-flex items-center justify-center gap-2 bg-mosaic-orange hover:bg-mosaic-orange-light text-white px-8 py-4 rounded-full font-display text-lg font-semibold tracking-wide transition-all duration-300 hover:scale-105"
            >
              Join the Waitlist
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/founding-members"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-full font-display text-lg font-semibold tracking-wide transition-all duration-300"
            >
              Become a Founding Member
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="w-full px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img
                src="/images/logo-mark.png"
                alt="The Human Mosaic"
                width={40}
                height={40}
                loading="lazy"
                className="w-10 h-10 object-contain"
              />
              <span className="font-display text-xl font-semibold text-white">The Human Mosaic</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Where every mind belongs. Every piece matters. A community initiative built on connection,
              diversity, and growth.
            </p>
            {SOCIAL_LINKS.length > 0 && (
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = socialIcons[social.label] ?? Instagram;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-mosaic-orange flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-4 h-4 text-white" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-6">Explore</h3>
            <ul className="space-y-3">
              {NAV_LINKS.filter((l) => l.href !== '/').map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-white/60 text-sm hover:text-mosaic-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={WAITLIST_PATH} className="text-white/60 text-sm hover:text-mosaic-orange transition-colors">
                  Join the Waitlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-6">Get Involved</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/founding-members" className="text-white/60 text-sm hover:text-mosaic-orange transition-colors">
                  Founding Membership
                </Link>
              </li>
              <li>
                <Link to="/mission" className="text-white/60 text-sm hover:text-mosaic-orange transition-colors">
                  Our Mission & Values
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-white/60 text-sm hover:text-mosaic-orange transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-mosaic-orange flex-shrink-0" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-white/60 text-sm hover:text-mosaic-orange transition-colors">
                  {CONTACT_EMAIL}
                </a>
              </div>
              {CONTACT_PHONE && (
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-mosaic-orange flex-shrink-0" />
                  <a href={`tel:${CONTACT_PHONE}`} className="text-white/60 text-sm hover:text-mosaic-orange transition-colors">
                    {CONTACT_PHONE}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full px-6 lg:px-12 py-6 border-t border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} The Human Mosaic. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="#" className="text-white/40 text-sm hover:text-white/70 transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="text-white/40 text-sm hover:text-white/70 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
