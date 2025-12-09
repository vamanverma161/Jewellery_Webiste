import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';

const Collections = () => {
  const collections = [
    {
      name: 'Diamond Rings',
      price: '$2,500 - $15,000',
      description: 'Exquisite diamond rings that symbolize eternal love and commitment',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/f206e997-4b74-4da0-b5c4-9757d2a71290.jpg',
      badge: 'Bestseller'
    },
    {
      name: 'Gold Necklaces',
      price: '$1,800 - $12,000',
      description: 'Luxurious gold necklaces that make a statement of elegance',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/f009fd7b-cf3b-47d4-a405-ff417b186ba1.jpg',
      badge: 'New'
    },
    {
      name: 'Elegant Earrings',
      price: '$800 - $5,000',
      description: 'Sophisticated earrings designed to enhance your natural beauty',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/946d654c-89ee-4501-8113-5d2b583576f0.jpg',
      badge: 'Popular'
    },
    {
      name: 'Luxury Bracelets',
      price: '$1,200 - $8,000',
      description: 'Stunning bracelets that add a touch of sophistication',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/b5d34ac2-f28f-4666-8f08-eec3197203f5.jpg',
      badge: 'Featured'
    },
    {
      name: 'Bridal Sets',
      price: '$5,000 - $25,000',
      description: 'Complete bridal collections for your perfect wedding day',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/b7356d0b-de1f-4e03-ad26-7a94eb4b0dde.jpg',
      badge: 'Exclusive'
    },
    {
      name: 'Premium Collection',
      price: '$10,000 - $50,000',
      description: 'Our most exclusive pieces featuring rare gemstones',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/6ca903d1-2306-4dc4-97d9-5aff198e311c.jpg',
      badge: 'Limited'
    }
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden w-full">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://miaoda-site-img.s3cdn.medo.dev/images/a9dcc70d-e123-486f-b3be-fd385f24f6c9.jpg')`
          }}
        />
        <div className="absolute inset-0 bg-foreground/80" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <Sparkles className="w-16 h-16 text-primary mx-auto mb-4" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl xl:text-7xl font-playfair font-bold text-background mb-6"
          >
            Our Collections
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl xl:text-2xl text-background/90"
          >
            Discover exquisite pieces crafted to perfection
          </motion.p>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-20 xl:py-32 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl xl:text-6xl font-playfair font-bold mb-6 gradient-text">Explore Our Masterpieces</h2>
            <p className="text-muted-foreground text-lg xl:text-xl max-w-3xl mx-auto">
              Each collection represents the pinnacle of craftsmanship and design excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {collections.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group cursor-pointer border-border hover:shadow-gold transition-all duration-500 h-full">
                  <div className="relative overflow-hidden h-96">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-primary text-primary-foreground">{item.badge}</Badge>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-background transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-lg leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-playfair font-semibold mb-2">{item.name}</h3>
                    <p className="text-primary font-semibold text-xl">{item.price}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Design CTA */}
      <section className="py-20 xl:py-32 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Card className="p-12 xl:p-16 text-center bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <CardContent className="p-0">
                <Sparkles className="w-16 h-16 text-primary mx-auto mb-6" />
                <h2 className="text-4xl xl:text-5xl font-playfair font-bold mb-6 gradient-text">Create Your Dream Piece</h2>
                <p className="text-muted-foreground text-lg xl:text-xl mb-8 max-w-2xl mx-auto">
                  Can't find exactly what you're looking for? Our master artisans can bring your vision to life with our bespoke design service.
                </p>
                <div className="flex flex-col xl:flex-row gap-4 justify-center">
                  <a href="mailto:info@jewelleryshop.com">
                    <button className="px-10 py-6 bg-primary hover:bg-primary-glow text-primary-foreground rounded-md text-lg font-medium transition-colors">
                      Request Custom Design
                    </button>
                  </a>
                  <button 
                    onClick={() => window.open('https://wa.me/918938034727?text=Hi,%20I%20am%20a%20new%20customer.', '_blank')}
                    className="px-10 py-6 border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white rounded-md text-lg font-medium transition-colors"
                  >
                    Chat on WhatsApp
                  </button>
                  <a href="tel:+15551234567">
                    <button className="px-10 py-6 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-md text-lg font-medium transition-colors">
                      Call Us Today
                    </button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 xl:py-32 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-12 text-center">
            {[
              {
                title: 'Certified Authenticity',
                description: 'Every piece comes with a certificate of authenticity and detailed gemstone grading'
              },
              {
                title: 'Lifetime Warranty',
                description: 'Comprehensive lifetime warranty covering craftsmanship and material defects'
              },
              {
                title: 'Free Resizing',
                description: 'Complimentary resizing service for the lifetime of your jewellery'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h3 className="text-2xl font-playfair font-semibold mb-4 text-primary">{feature.title}</h3>
                <p className="text-background/80 text-lg">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Collections;