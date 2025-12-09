import { motion } from 'framer-motion';
import { Award, Users, Heart, Sparkles, Target, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background overflow-x-hidden w-full">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://miaoda-site-img.s3cdn.medo.dev/images/a9003d0c-a282-aae-9c94-44abaa701456.jpg')`
          }}
        />
        <div className="absolute inset-0 bg-foreground/80" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl xl:text-7xl font-playfair font-bold text-background mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl xl:text-2xl text-background/90"
          >
            Three decades of crafting timeless elegance
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 xl:py-32 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid xl:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl xl:text-6xl font-playfair font-bold mb-8 gradient-text">A Legacy of Excellence</h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Founded in 1990, Jewellery Shop began as a small family workshop with a simple vision: to create jewellery that captures the essence of life's most precious moments. What started as a passion project has grown into a renowned destination for exquisite, handcrafted jewellery.
              </p>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Our founder, Master Jeweller Alexander Sterling, brought together a team of skilled artisans who shared his commitment to perfection. Each piece that leaves our workshop is a testament to their dedication, combining centuries-old techniques with contemporary design sensibilities.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Today, we continue to honor that original vision while embracing innovation. Our collections reflect the perfect balance between tradition and modernity, ensuring that every piece we create becomes a cherished heirloom for generations to come.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10">
                <img
                  src="https://miaoda-site-img.s3cdn.medo.dev/images/da9b1562-3c99-4bcc-91cb-78c4962af709.jpg"
                  alt="Our workshop"
                  className="rounded-lg shadow-elegant w-full h-[500px] xl:h-[600px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-primary rounded-lg -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 xl:py-32 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl xl:text-6xl font-playfair font-bold mb-6 gradient-text">Our Values</h2>
            <p className="text-muted-foreground text-lg xl:text-xl max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Excellence',
                description: 'We never compromise on quality. Every piece is crafted to the highest standards using only the finest materials.'
              },
              {
                icon: Heart,
                title: 'Passion',
                description: 'Our love for jewellery craftsmanship drives us to create pieces that truly resonate with the heart.'
              },
              {
                icon: Users,
                title: 'Trust',
                description: 'Building lasting relationships with our clients through transparency, integrity, and exceptional service.'
              },
              {
                icon: Sparkles,
                title: 'Innovation',
                description: 'Blending traditional techniques with modern design to create contemporary masterpieces.'
              },
              {
                icon: Target,
                title: 'Precision',
                description: 'Meticulous attention to detail ensures every piece meets our exacting standards of perfection.'
              },
              {
                icon: TrendingUp,
                title: 'Sustainability',
                description: 'Committed to ethical sourcing and environmentally responsible practices in all our operations.'
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-8 hover:shadow-gold transition-all duration-300 border-border h-full">
                  <CardContent className="p-0">
                    <div className="mb-6 inline-block p-4 bg-primary/10 rounded-full">
                      <value.icon className="w-12 h-12 text-primary" />
                    </div>
                    <h3 className="text-2xl font-playfair font-semibold mb-4">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 xl:py-32 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-8">
            {[
              { number: '30+', label: 'Years of Excellence' },
              { number: '10K+', label: 'Happy Clients' },
              { number: '50+', label: 'Master Artisans' },
              { number: '100K+', label: 'Pieces Crafted' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl xl:text-6xl font-playfair font-bold text-primary mb-4">{stat.number}</div>
                <div className="text-muted-foreground text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 xl:py-32 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl xl:text-6xl font-playfair font-bold mb-6">Experience Our Craftsmanship</h2>
            <p className="text-background/80 text-lg xl:text-xl mb-12">
              Visit our showroom to see our collections and meet our master artisans
            </p>
            <div className="flex flex-col xl:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate('/collections')}
                size="lg"
                className="bg-primary hover:bg-primary-glow text-primary-foreground px-10 py-7 text-lg"
              >
                View Collections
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
                onClick={() => navigate('/contact')}
                size="lg"
                variant="outline"
                className="border-2 border-background text-background hover:bg-background hover:text-foreground px-10 py-7 text-lg"
              >
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;