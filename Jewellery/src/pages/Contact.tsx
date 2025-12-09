import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';

interface ContactFormData {
  name: string;
  phone: string;
  message: string;
}

const Contact = () => {
  const { toast } = useToast();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    console.log('Form data:', data);
    toast({
      title: 'Message Sent!',
      description: 'Thank you for contacting us. We will get back to you within 24 hours.'
    });
    reset();
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden w-full">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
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
            Get In Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl xl:text-2xl text-background/90"
          >
            We'd love to hear from you
          </motion.p>
        </div>
      </section>

      {/* Contact Form and Info Section */}
      <section className="py-20 xl:py-32 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid xl:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl xl:text-5xl font-playfair font-bold mb-8 gradient-text">Send Us a Message</h2>
              <Card className="p-8 shadow-elegant">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      {...register('name', { required: 'Name is required' })}
                      placeholder="John Doe"
                      className="mt-2"
                    />
                    {errors.name && (
                      <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      {...register('phone', { required: 'Phone number is required' })}
                      placeholder="+91 8938034727"
                      className="mt-2"
                    />
                    {errors.phone && (
                      <p className="text-destructive text-sm mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      {...register('message', { required: 'Message is required' })}
                      placeholder="Tell us about your requirements..."
                      rows={6}
                      className="mt-2"
                    />
                    {errors.message && (
                      <p className="text-destructive text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary-glow text-primary-foreground py-6 text-lg"
                    >
                      Send Message
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={() => window.open('https://wa.me/918938034727?text=Hi,%20I%20am%20a%20new%20customer.', '_blank')}
                      className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Contact via WhatsApp
                    </Button>
                  </div>
                </form>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl xl:text-5xl font-playfair font-bold mb-8 gradient-text">Contact Information</h2>
              
              <div className="space-y-6 mb-12">
                <Card className="p-6 hover:shadow-gold transition-all duration-300">
                  <CardContent className="p-0 flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Phone</h3>
                      <p className="text-muted-foreground">+91 8938034727</p>
                    </div>
                  </CardContent>
                </Card>

                <Card 
                  className="p-6 hover:shadow-gold transition-all duration-300 cursor-pointer bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800"
                  onClick={() => window.open('https://wa.me/918938034727?text=Hi,%20I%20am%20a%20new%20customer.', '_blank')}
                >
                  <CardContent className="p-0 flex items-start gap-4">
                    <div className="p-3 bg-green-600/10 rounded-full">
                      <MessageCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1 text-green-700 dark:text-green-400">WhatsApp</h3>
                      <p className="text-muted-foreground">+91 8938034727</p>
                      <p className="text-sm text-green-600 dark:text-green-500 mt-1">Click to chat instantly</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="p-6 hover:shadow-gold transition-all duration-300">
                  <CardContent className="p-0 flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Email</h3>
                      <p className="text-muted-foreground">info@jewelleryshop.com</p>
                      <p className="text-muted-foreground">support@jewelleryshop.com</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="p-6 hover:shadow-gold transition-all duration-300">
                  <CardContent className="p-0 flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Address</h3>
                      <p className="text-muted-foreground">123 Luxury Avenue</p>
                      <p className="text-muted-foreground">New York, NY 10001</p>
                      <p className="text-muted-foreground">United States</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="p-6 hover:shadow-gold transition-all duration-300">
                  <CardContent className="p-0 flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Business Hours</h3>
                      <p className="text-muted-foreground">Monday - Friday: 10:00 AM - 7:00 PM</p>
                      <p className="text-muted-foreground">Saturday: 10:00 AM - 6:00 PM</p>
                      <p className="text-muted-foreground">Sunday: 12:00 PM - 5:00 PM</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Map */}
              <div className="rounded-lg overflow-hidden shadow-elegant h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9476519598093!2d-73.99185368459395!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Location Map"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 xl:py-32 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl xl:text-6xl font-playfair font-bold mb-6 gradient-text">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg xl:text-xl max-w-3xl mx-auto">
              Find answers to common questions about our services
            </p>
          </motion.div>

          <div className="grid xl:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                question: 'Do you offer custom design services?',
                answer: 'Yes! Our master artisans can create bespoke pieces tailored to your exact specifications. Schedule a consultation to discuss your vision.'
              },
              {
                question: 'What is your return policy?',
                answer: 'We offer a 30-day return policy for all purchases. Items must be in original condition with all documentation and packaging.'
              },
              {
                question: 'Do you provide certification for gemstones?',
                answer: 'Absolutely. All our gemstones come with certificates from internationally recognized gemological laboratories.'
              },
              {
                question: 'How long does custom design take?',
                answer: 'Custom pieces typically take 4-8 weeks depending on complexity. We will provide a detailed timeline during your consultation.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 hover:shadow-gold transition-all duration-300 h-full">
                  <CardContent className="p-0">
                    <h3 className="text-xl font-playfair font-semibold mb-3 text-primary">{faq.question}</h3>
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;