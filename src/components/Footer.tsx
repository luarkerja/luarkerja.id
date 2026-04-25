import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  IconAppsFilled,
  IconBrandTwitter,
  IconBrandLinkedin,
  IconBrandDribbble,
  IconBrandGithub,
} from '@tabler/icons-react';
import { Link } from '@tanstack/react-router';

const Footer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const changeLang = (l: string) => {
    i18n.changeLanguage(l);
    localStorage.setItem('appLang', l);
  };

  return (
    <footer className="w-full bg-white/5 backdrop-blur-2xl pt-20 pb-8 mt-20 border-t border-white/10 text-[#F5E8D8] relative z-10 shadow-[0_-8px_32px_rgba(0,0,0,0.1)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          {/* Left: Logo and Newsletter */}
          <div className="w-full md:w-1/3">
            <div className="flex items-center gap-2 mb-4">
              <IconAppsFilled size={24} className="text-[#FF6F61]" />
              <span className="text-xl font-bold tracking-tight text-[#F5E8D8]">LuarKerja</span>
            </div>
            <p className="text-sm text-[#C2B5A5] mb-6 max-w-xs">
              {t(
                'footer.description',
                'LuarKerja app is designed to revolutionize how businesses operate.',
              )}
            </p>
            <div className="mb-2">
              <h4 className="font-semibold text-sm mb-3 text-[#F5E8D8]">
                {t('footer.subscribeTitle', 'Subscribe to our Weekly Newsletter')}
              </h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder={t('footer.emailPlaceholder', 'Enter email...')}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-l-md px-4 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-white/20 text-[#F5E8D8] placeholder-[#C2B5A5]/50"
                />
                <button className="bg-[#F5E8D8] text-[#1C1C1C] px-4 py-2 rounded-r-md text-sm font-medium hover:bg-[#FF4500] hover:text-[#F5E8D8] transition-colors">
                  {t('footer.subscribeButton', 'Subscribe')}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Link Columns */}
          <div className="w-full md:w-2/3 flex flex-wrap md:flex-nowrap justify-between md:justify-end md:gap-24 gap-10">
            {/* Pages Column */}
            <div>
              <h3 className="font-bold text-sm text-[#F5E8D8] mb-6">
                {t('footer.pages', 'Pages')}
              </h3>
              <ul className="space-y-3 text-[#C2B5A5] text-sm">
                <li>
                  <Link to="/" className="hover:text-[#F5E8D8] transition-colors">
                    {t('nav.home', 'Home')}
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="hover:text-[#F5E8D8] transition-colors">
                    {t('nav.products', 'Products')}
                  </Link>
                </li>
                <li>
                  <Link to="/resources" className="hover:text-[#F5E8D8] transition-colors">
                    {t('nav.resources', 'Resources')}
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="hover:text-[#F5E8D8] transition-colors">
                    {t('nav.pricing', 'Pricing')}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#F5E8D8] transition-colors">
                    {t('nav.contact', 'Contact')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Utility Column */}
            <div>
              <h3 className="font-bold text-sm text-[#F5E8D8] mb-6">
                {t('footer.utility', 'Utility')}
              </h3>
              <ul className="space-y-3 text-[#C2B5A5] text-sm">
                <li>
                  <Link to="/" className="hover:text-[#F5E8D8] transition-colors">
                    {t('footer.styleGuide', 'Style guide')}
                  </Link>
                </li>
                <li>
                  <Link to="/" className="hover:text-[#F5E8D8] transition-colors">
                    {t('footer.404', '404 Page')}
                  </Link>
                </li>
                <li>
                  <Link to="/" className="hover:text-[#F5E8D8] transition-colors">
                    {t('footer.licenses', 'Licenses')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Follow Us Column */}
            <div>
              <h3 className="font-bold text-sm text-[#F5E8D8] mb-6">
                {t('footer.followUs', 'Follow us')}
              </h3>
              <div className="flex gap-3 text-[#C2B5A5]">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#F5E8D8] transition-colors">
                  <IconBrandTwitter size={20} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#F5E8D8] transition-colors">
                  <IconBrandLinkedin size={20} />
                </a>
                <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#F5E8D8] transition-colors">
                  <IconBrandDribbble size={20} />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#F5E8D8] transition-colors">
                  <IconBrandGithub size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Language Switcher */}
        <div className="pt-8 border-t border-[#3D3D3D] flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-[#C2B5A5]">
          <p className="order-3 md:order-1">
            {t('footer.copyright', '© 2026 LuarKerja. All rights reserved.')}
          </p>

          <div className="flex gap-4 order-2">
            <Link to="/" className="hover:text-[#F5E8D8] transition-colors">
              {t('footer.privacyPolicy', 'Privacy Policy')}
            </Link>
            <Link to="/" className="hover:text-[#F5E8D8] transition-colors">
              {t('footer.termsOfService', 'Terms of Service')}
            </Link>
          </div>

          <div className="order-1 md:order-3 relative flex items-center bg-white/5 backdrop-blur-md border border-white/10 shadow-inner rounded-full p-1 w-fit">
            {['id', 'en'].map((l) => (
              <button
                key={l}
                onClick={() => changeLang(l)}
                className={`relative z-10 flex items-center gap-2 px-4 py-2 text-sm font-bold transition-colors ${
                  lang === l ? 'text-[#1C1C1C]' : 'text-[#C2B5A5] hover:text-[#F5E8D8]'
                }`}
              >
                {lang === l && (
                  <motion.div
                    layoutId="lang-active"
                    className="absolute inset-0 bg-[#F5E8D8] rounded-full shadow-sm"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-20 flex items-center gap-2 uppercase tracking-wide">
                  <img
                    src={
                      l === 'id'
                        ? 'https://flagcdn.com/w20/id.png'
                        : 'https://flagcdn.com/w20/gb.png'
                    }
                    alt={l}
                    className="w-4 h-auto rounded-[2px] shadow-sm"
                  />
                  {l}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
