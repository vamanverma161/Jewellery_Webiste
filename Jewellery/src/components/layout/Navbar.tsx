import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Gem, Menu, X, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Collections', path: '/collections' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-card/95 backdrop-blur-md shadow-elegant' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => handleNavigation('/')} className="flex items-center gap-2 group">
            <Gem className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform" />
            <span className="text-2xl font-playfair font-bold gradient-text">Jewellery Shop</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavigation(link.path)}
                className={`text-foreground hover:text-primary transition-colors relative ${
                  location.pathname === link.path ? 'text-primary' : ''
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Button
              onClick={() => handleNavigation('/collections')}
              className="bg-primary hover:bg-primary-glow text-primary-foreground hidden xl:block"
            >
              Shop Now
            </Button>
            
            {/* WhatsApp Button - Hidden on mobile */}
            <a 
              href="https://wa.me/918938034727?text=Hi,%20I%20am%20a%20new%20customer." 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden xl:flex items-center justify-center p-2 bg-green-600 rounded-full text-white hover:bg-green-700 transition-colors"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-[72px] left-0 right-0 z-30 bg-card/95 backdrop-blur-md shadow-elegant xl:hidden"
        >
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavigation(link.path)}
                className={`text-left py-2 text-foreground hover:text-primary transition-colors ${
                  location.pathname === link.path ? 'text-primary font-semibold' : ''
                }`}
              >
                {link.name}
              </button>
            ))}
            <a 
              href="https://wa.me/918938034727?text=Hi,%20I%20am%20a%20new%20customer." 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat on WhatsApp
            </a>
            <Button
              onClick={() => handleNavigation('/collections')}
              className="bg-primary hover:bg-primary-glow text-primary-foreground w-full mt-2"
            >
              Shop Now
            </Button>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Navbar;