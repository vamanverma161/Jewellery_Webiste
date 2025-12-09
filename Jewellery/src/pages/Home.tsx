import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Gem, ArrowRight, Sparkles, Award, Shield, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const { scrollYProgress } = useScroll();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background overflow-x-hidden w-full">
      {/* Hero Section */}
      <HeroSection scrollYProgress={scrollYProgress} navigate={navigate} />

      {/* Features Section */}
      <FeaturesSection />

      {/* Featured Collections Preview */}
      <FeaturedCollectionsSection navigate={navigate} />

      {/* Why Choose Us Section */}
      <WhyChooseUsSection />

      {/* CTA Section */}
      <CTASection navigate={navigate} />
    </div>
  );
};

// Hero Section Component
const HeroSection = ({ scrollYProgress, navigate }: { scrollYProgress: any; navigate: any }) => {
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://miaoda-site-img.s3cdn.medo.dev/images/3e50943d-5880-4599-8d9d-de8d657144f8.jpg')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-foreground/70 to-foreground/90" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 text-center px-4 max-w-5xl mx-auto">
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
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl xl:text-8xl font-playfair font-bold text-background mb-6 leading-tight"
        >
          Sparkle Beyond Time
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl xl:text-3xl text-background/90 mb-12 font-light max-w-3xl mx-auto"
        >
          Discover exquisite jewellery crafted with passion and precision. Each piece tells a unique story of elegance and timeless beauty.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col xl:flex-row gap-4 justify-center items-center"
        >
          <Button
            onClick={() => navigate('/collections')}
            size="lg"
            className="bg-background text-foreground hover:bg-background/90 shadow-gold text-lg px-10 py-7 group"
          >
            Explore Collections
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            onClick={() => navigate('/about')}
            size="lg"
            variant="outline"
            className="border-2 border-background text-background hover:bg-background hover:text-foreground text-lg px-10 py-7"
          >
            Our Story
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          className="w-6 h-10 border-2 border-background rounded-full flex justify-center"
        >
          <motion.div className="w-1 h-3 bg-background rounded-full mt-2" />
        </motion.div>
      </motion.div>
    </section>
  );
};

// Features Section Component
const FeaturesSection = () => {
  const features = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Handcrafted with the finest materials and exceptional attention to detail'
    },
    {
      icon: Shield,
      title: 'Lifetime Warranty',
      description: 'Every piece comes with our comprehensive lifetime warranty guarantee'
    },
    {
      icon: Heart,
      title: 'Custom Design',
      description: 'Create your dream piece with our bespoke jewellery design service'
    },
    {
      icon: Gem,
      title: 'Certified Gems',
      description: 'All our gemstones are certified and ethically sourced worldwide'
    }
  ];

  return (
    <section className="py-20 xl:py-32 bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl xl:text-6xl font-playfair font-bold mb-6 gradient-text">Why Choose Us</h2>
          <p className="text-muted-foreground text-lg xl:text-xl max-w-3xl mx-auto">
            Experience the perfect blend of traditional craftsmanship and modern elegance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-8 text-center hover:shadow-gold transition-all duration-300 border-border group cursor-pointer h-full">
                <CardContent className="p-0">
                  <div className="mb-6 inline-block p-4 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-2xl font-playfair font-semibold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Featured Collections Section Component
const FeaturedCollectionsSection = ({ navigate }: { navigate: any }) => {
  const collections = [
    {
      name: 'Diamond Rings',
      description: 'Timeless elegance for your special moments',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/f206e997-4b74-4da0-b5c4-9757d2a71290.jpg'
    },
    {
      name: 'Gold Necklaces',
      description: 'Luxurious pieces that make a statement',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/f009fd7b-cf3b-47d4-a405-ff417b186ba1.jpg'
    },
    {
      name: 'Bridal Sets',
      description: 'Perfect for your unforgettable day',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/b7356d0b-de1f-4e03-ad26-7a94eb4b0dde.jpg'
    }
  ];

  return (
    <section className="py-20 xl:py-32 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl xl:text-6xl font-playfair font-bold mb-6 gradient-text">Featured Collections</h2>
          <p className="text-muted-foreground text-lg xl:text-xl max-w-3xl mx-auto">
            Explore our most sought-after pieces, each crafted to perfection
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-12">
          {collections.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden group cursor-pointer border-border hover:shadow-gold transition-all duration-500">
                <div className="relative overflow-hidden h-96">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-background transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-lg">{item.description}</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-playfair font-semibold mb-2">{item.name}</h3>
                  <Button
                    variant="link"
                    className="p-0 h-auto text-primary hover:text-primary-glow group/btn"
                    onClick={() => navigate('/collections')}
                  >
                    View Collection
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button
            onClick={() => navigate('/collections')}
            size="lg"
            className="bg-primary hover:bg-primary-glow text-primary-foreground px-10 py-6 text-lg group"
          >
            View All Collections
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

// Why Choose Us Section Component
const WhyChooseUsSection = () => {
  return (
    <section className="py-20 xl:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid xl:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10">
              <img
                src="https://miaoda-site-img.s3cdn.medo.dev/images/a9003d0c-a282-4aae-9c94-44abaa701456.jpg"
                alt="Jewellery craftsmanship"
                className="rounded-lg shadow-elegant w-full h-[500px] xl:h-[600px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-primary rounded-lg -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl xl:text-6xl font-playfair font-bold mb-8 gradient-text">Crafted with Passion</h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              For over three decades, we have been crafting exceptional jewellery pieces that celebrate life's most precious moments. Our master artisans combine traditional techniques with contemporary design to create timeless treasures.
            </p>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Every piece in our collection is meticulously handcrafted using the finest materials, ensuring unparalleled quality and beauty. We believe that jewellery is more than an accessory—it's a legacy that transcends generations.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-6 bg-card rounded-lg shadow-elegant">
                <div className="text-4xl font-playfair font-bold text-primary mb-2">30+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center p-6 bg-card rounded-lg shadow-elegant">
                <div className="text-4xl font-playfair font-bold text-primary mb-2">10K+</div>
                <div className="text-muted-foreground">Happy Clients</div>
              </div>
            </div>

            <Button
              size="lg"
              className="bg-primary hover:bg-primary-glow text-primary-foreground px-10 py-6 text-lg"
            >
              Learn More About Us
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// CTA Section Component
const CTASection = ({ navigate }: { navigate: any }) => {
  return (
    <section className="py-20 xl:py-32 bg-foreground text-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-glow rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-4xl xl:text-6xl font-playfair font-bold mb-6">Ready to Find Your Perfect Piece?</h2>
          <p className="text-background/80 text-lg xl:text-xl mb-12 max-w-2xl mx-auto">
            Visit our showroom or browse our collections online. Our experts are here to help you find the perfect jewellery for any occasion.
          </p>
          <div className="flex flex-col xl:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate('/contact')}
              size="lg"
              className="bg-primary hover:bg-primary-glow text-primary-foreground px-10 py-7 text-lg group"
            >
              Book an Appointment
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              onClick={() => window.open('https://wa.me/918938034727?text=Hi,%20I%20am%20a%20new%20customer.', '_blank')}
              size="lg"
              variant="outline"
              className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-10 py-7 text-lg"
            >
              Chat on WhatsApp
            </Button>
            <Button
              onClick={() => navigate('/gallery')}
              size="lg"
              variant="outline"
              className="border-2 border-background text-background hover:bg-background hover:text-foreground px-10 py-7 text-lg"
            >
              View Gallery
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
