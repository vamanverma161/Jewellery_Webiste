import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      url: 'https://miaoda-site-img.s3cdn.medo.dev/images/6ca903d1-2306-4dc4-97d9-5aff198e311c.jpg',
      title: 'Diamond Collection',
      category: 'Rings'
    },
    {
      url: 'https://miaoda-site-img.s3cdn.medo.dev/images/a9dcc70d-e123-486f-b3be-fd385f24f6c9.jpg',
      title: 'Gold Elegance',
      category: 'Necklaces'
    },
    {
      url: 'https://miaoda-site-img.s3cdn.medo.dev/images/da9b1562-3c99-4bcc-91cb-78c4962af709.jpg',
      title: 'Luxury Showcase',
      category: 'Collections'
    },
    {
      url: 'https://miaoda-site-img.s3cdn.medo.dev/images/f206e997-4b74-4da0-b5c4-9757d2a71290.jpg',
      title: 'Engagement Rings',
      category: 'Rings'
    },
    {
      url: 'https://miaoda-site-img.s3cdn.medo.dev/images/946d654c-89ee-4501-8113-5d2b583576f0.jpg',
      title: 'Diamond Earrings',
      category: 'Earrings'
    },
    {
      url: 'https://miaoda-site-img.s3cdn.medo.dev/images/b5d34ac2-f28f-4666-8f08-eec3197203f5.jpg',
      title: 'Gold Bracelets',
      category: 'Bracelets'
    },
    {
      url: 'https://miaoda-site-img.s3cdn.medo.dev/images/b7356d0b-de1f-4e03-ad26-7a94eb4b0dde.jpg',
      title: 'Bridal Collection',
      category: 'Bridal'
    },
    {
      url: 'https://miaoda-site-img.s3cdn.medo.dev/images/f009fd7b-cf3b-47d4-a405-ff417b186ba1.jpg',
      title: 'Pendant Necklaces',
      category: 'Necklaces'
    },
    {
      url: 'https://miaoda-site-img.s3cdn.medo.dev/images/a9003d0c-a282-aae-9c94-44abaa701456.jpg',
      title: 'Showroom Display',
      category: 'Collections'
    }
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden w-full">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://miaoda-site-img.s3cdn.medo.dev/images/da9b1562-3c99-4bcc-91cb-78c4962af709.jpg')`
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
            Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl xl:text-2xl text-background/90"
          >
            A visual journey through our finest creations
          </motion.p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 xl:py-32 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl xl:text-6xl font-playfair font-bold mb-6 gradient-text">Our Masterpieces</h2>
            <p className="text-muted-foreground text-lg xl:text-xl max-w-3xl mx-auto">
              Explore our collection of exquisite jewellery pieces, each telling its own unique story
            </p>
          </motion.div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative overflow-hidden rounded-lg group cursor-pointer h-96"
                onClick={() => setSelectedImage(image.url)}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <ZoomIn className="w-12 h-12 text-background" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-background transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-playfair font-semibold mb-1">{image.title}</h3>
                  <p className="text-background/80">{image.category}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/95 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 p-2 rounded-full bg-background/10 hover:bg-background/20 transition-colors"
              onClick={() => setSelectedImage(null)}
              aria-label="Close"
            >
              <X className="w-8 h-8 text-background" />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImage}
              alt="Gallery item"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-elegant"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="py-20 xl:py-32 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl xl:text-6xl font-playfair font-bold mb-6 gradient-text">Fall in Love with Our Designs?</h2>
            <p className="text-muted-foreground text-lg xl:text-xl mb-12">
              Visit our showroom to experience these masterpieces in person
            </p>
            <div className="flex flex-col xl:flex-row gap-4 justify-center">
              <a href="tel:+15551234567">
                <button className="px-10 py-6 bg-primary hover:bg-primary-glow text-primary-foreground rounded-md text-lg font-medium transition-colors">
                  Book an Appointment
                </button>
              </a>
              <a href="mailto:info@jewelleryshop.com">
                <button className="px-10 py-6 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-md text-lg font-medium transition-colors">
                  Request Information
                </button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;