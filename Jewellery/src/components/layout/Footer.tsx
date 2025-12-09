import { useState } from 'react';
import { Gem, Instagram, Facebook, Twitter, ArrowUp, MessageCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

const Footer = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: 'Subscribed!',
      description: 'Thank you for subscribing to our newsletter.'
    });
    (e.target as HTMLFormElement).reset();
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-foreground text-background py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-12 mb-12">
            <div>
              <button onClick={() => handleNavigation('/')} className="flex items-center gap-2 mb-4 group">
                <Gem className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform" />
                <span className="text-2xl font-playfair font-bold text-primary">Jewellery Shop</span>
              </button>
              <p className="text-background/80 leading-relaxed">
                Crafting timeless elegance since 1990. Your trusted destination for exquisite jewellery that celebrates life's most precious moments.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-playfair font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <button onClick={() => handleNavigation('/')} className="block text-background/80 hover:text-primary transition-colors">
                  Home
                </button>
                <button onClick={() => handleNavigation('/about')} className="block text-background/80 hover:text-primary transition-colors">
                  About Us
                </button>
                <button onClick={() => handleNavigation('/collections')} className="block text-background/80 hover:text-primary transition-colors">
                  Collections
                </button>
                <button onClick={() => handleNavigation('/gallery')} className="block text-background/80 hover:text-primary transition-colors">
                  Gallery
                </button>
                <button onClick={() => handleNavigation('/contact')} className="block text-background/80 hover:text-primary transition-colors">
                  Contact
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-playfair font-semibold mb-4">Follow Us</h3>
              <p className="text-background/80 mb-4">Stay connected with us on social media</p>
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-background/10 rounded-full text-background/80 hover:text-primary hover:bg-background/20 transition-all" aria-label="Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 bg-background/10 rounded-full text-background/80 hover:text-primary hover:bg-background/20 transition-all" aria-label="Facebook">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 bg-background/10 rounded-full text-background/80 hover:text-primary hover:bg-background/20 transition-all" aria-label="Twitter">
                  <Twitter className="w-5 h-5" />
                </a>
                <a 
                  href="https://wa.me/918938034727?text=Hi,%20I%20am%20a%20new%20customer." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-background/10 rounded-full text-background/80 hover:text-green-500 hover:bg-background/20 transition-all" 
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-playfair font-semibold mb-4">Newsletter</h3>
              <p className="text-background/80 mb-4">Subscribe to receive exclusive offers and updates</p>
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Your email"
                  required
                  className="bg-background/10 border-background/20 text-background placeholder:text-background/50"
                />
                <Button type="submit" className="w-full bg-primary hover:bg-primary-glow text-primary-foreground">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8">
            <div className="flex flex-col xl:flex-row justify-between items-center gap-4">
              <p className="text-background/80 text-center xl:text-left">
                2025 Jewellery Shop
              </p>
              <div className="flex gap-6 text-background/80 text-sm">
                <button className="hover:text-primary transition-colors">Privacy Policy</button>
                <button className="hover:text-primary transition-colors">Terms of Service</button>
                <button className="hover:text-primary transition-colors">Shipping Policy</button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-primary text-primary-foreground shadow-gold hover:bg-primary-glow transition-all duration-300"
            aria-label="Back to top"
          >
            <ArrowUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default Footer;