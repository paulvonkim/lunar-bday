import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Linkedin, Mail, Globe } from 'lucide-react';

export function ProfileButton() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Mail, label: 'Email', href: '#' },
    { icon: Globe, label: 'Website', href: '#' },
  ];

  return (
    <div className="fixed top-6 left-6 z-50">
      {/* Profile Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full backdrop-blur-[20px] bg-white/50 border border-white/70 shadow-[0_4px_16px_rgba(168,85,247,0.2)] hover:shadow-[0_6px_20px_rgba(168,85,247,0.35)] transition-all duration-300 flex items-center justify-center"
      >
        <span className="text-purple-600">P</span>
      </motion.button>

      {/* Dropdown Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 left-0 w-56 backdrop-blur-[30px] bg-white/50 border border-white/70 rounded-[20px] shadow-[0_8px_32px_rgba(31,38,135,0.2)] overflow-hidden"
          >
            <div className="p-4 space-y-2">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/40 transition-all duration-200 group"
                >
                  <link.icon className="h-4 w-4 text-purple-600 group-hover:text-purple-700" />
                  <span className="text-gray-800 group-hover:text-gray-900">{link.label}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
