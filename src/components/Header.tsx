import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Header: React.FC = () => {
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.95]);
  const headerBackground = useTransform(
    scrollY,
    [0, 100],
    ['rgba(0, 45, 98, 0)', 'rgba(0, 45, 98, 0.98)']
  );

  const menuItems = [
    { label: 'Tableau de bord', href: '#dashboard' },
    { label: 'Décisions', href: '#decisions' },
    { label: 'Analyses', href: '#analyses' },
    { label: 'Recommandations', href: '#recommendations' },
  ];

  return (
    <motion.header
      style={{ opacity: headerOpacity, backgroundColor: headerBackground }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-[#00AEEF] to-[#002D62] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg md:text-xl">AI</span>
            </div>
            <span className="text-white font-semibold text-lg md:text-xl">
              Décision IA
            </span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                whileHover={{ scale: 1.05, color: '#00AEEF' }}
                className="text-white hover:text-[#00AEEF] transition-colors duration-200 font-medium text-sm lg:text-base"
              >
                {item.label}
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block px-4 py-2 bg-[#00AEEF] text-white rounded-lg font-medium hover:bg-[#0099d6] transition-colors duration-200 text-sm"
            >
              Nouvelle décision
            </motion.button>
            <div className="w-8 h-8 md:w-10 md:h-10 bg-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">
              <svg
                className="w-5 h-5 md:w-6 md:h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </nav>
    </motion.header>
  );
};

export default Header;
