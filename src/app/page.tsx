"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Navigation component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { id: "biography", label: "Biography" },
    { id: "education", label: "Education" },
    { id: "gallery", label: "Gallery" },
    { id: "videos", label: "Videos" },
    { id: "schedule", label: "Schedule" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-[#0a0a0a]/95 backdrop-blur-sm py-4" : "bg-transparent py-6"
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-serif text-xl font-bold text-[#f5f5f0] hover:text-[#c9a227] transition-colors"
        >
          JS
        </button>
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-sm text-[#6a6a6a] hover:text-[#f5f5f0] transition-colors uppercase tracking-wider"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

// Hero Section
function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1920&q=80')",
          }}
        />
        <div className="hero-gradient absolute inset-0" />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 text-center px-6"
      >
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[#c9a227] uppercase tracking-[0.3em] text-sm mb-4"
        >
          Classical Conductor
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-[#f5f5f0] mb-6"
        >
          José Salazar
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-[#6a6a6a] text-lg md:text-xl max-w-2xl mx-auto"
        >
          Jette Parker Ballet Conductor<br />
          Royal Opera House, London
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-[#c9a227] to-transparent" />
      </motion.div>
    </section>
  );
}

// Biography Section
function Biography() {
  return (
    <section id="biography" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 md:gap-20 items-start"
        >
          <div>
            <h2 className="font-serif text-4xl md:text-5xl text-[#f5f5f0] mb-8">Biography</h2>
            <div className="w-20 h-[1px] bg-[#c9a227] mb-8" />
          </div>
          <div className="space-y-6 text-[#6a6a6a] leading-relaxed">
            <p className="text-lg text-[#f5f5f0]">
              Born in 1997, on Margarita Island, Venezuela, José Salazar is a young conductor with considerable experience, a wide repertoire and a flair for programming.
            </p>
            <p>
              He has been appointed Jette Parker Ballet Conductor at the Royal Opera House in London, working with the Royal Ballet until 2025. From 2018 until 2023, he worked as Artistic and Music Director of El Sistema Greece, performing and programming concerts in Greece's most prestigious concert venues and festivals, while continuing to accept multiple invitations as a guest conductor internationally.
            </p>
            <p>
              Having initially come to prominence at around 14 years old, José has conducted innumerable concerts in his native Venezuela and abroad, collaborating with different professional and youth orchestras. His work and story has received coverage on China National TV, Reuters and in The Guardian amongst others.
            </p>
            <p>
              Initiated in conducting by his mentor Felipe Izcaray, José has also participated in masterclasses with prestigious conductors, such as Riccardo Muti, Dick van Gasteren, Manfred Huss at the Swarowsky Akademie, Rüdiger Bohn, Eduardo Marturet, Christoph Eschenbach and Michalis Economou.
            </p>
            <p className="text-[#c9a227]">
              Recent highlights include José's US debut at the Walt Disney Concert Hall with the Symphony Orchestra of the YOLA National Festival, working closely and under the guidance of Gustavo Dudamel (July 2024) and his Birmingham Royal Ballet debut, conducting several performances of Sir Frederick Ashton's La Fille Mal Gardée (October 2024).
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Education Section
function Education() {
  return (
    <section id="education" className="py-24 md:py-32 px-6 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-[#f5f5f0] mb-4">Music Education</h2>
          <div className="w-20 h-[1px] bg-[#c9a227] mb-12" />
          
          <p className="text-lg text-[#f5f5f0] mb-12 max-w-3xl leading-relaxed">
            José believes in education and access to artistic quality as fundamental pillars for social development. Coming from "El Sistema" in Venezuela, he has taken on the mission to ensure music learning of the highest quality is accessible, considering also the holistic and personal development of each student.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Academy of Impact Through Music (AIM)",
                description: "Collaborating as conductor, group leader, and teaching artist in global initiatives"
              },
              {
                title: "International Teaching Artists Collaborative (ITAC)",
                description: "Participating in global discussions for improvement of arts education"
              },
              {
                title: "El Sistema Greece",
                description: "Five years as Artistic and Music Director, developing artistic planning and academic structure"
              },
              {
                title: "Lectures & Advocacy",
                description: "Speaking at University of Berklee Valencia, University of Applied Arts Vienna, Tata Institute Mumbai"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 border border-[#222] hover:border-[#c9a227] transition-colors"
              >
                <h3 className="font-serif text-xl text-[#f5f5f0] mb-3">{item.title}</h3>
                <p className="text-[#6a6a6a]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Gallery Section
function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  // Placeholder images - in production, these would come from the Drive
  const images = [
    { src: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80", alt: "Concert performance" },
    { src: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800&q=80", alt: "Conducting" },
    { src: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800&q=80", alt: "Performance" },
    { src: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&q=80", alt: "Orchestra" },
    { src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80", alt: "Stage" },
    { src: "https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?w=800&q=80", alt: "Concert" },
  ];

  return (
    <section id="gallery" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-[#f5f5f0] mb-4">Gallery</h2>
          <div className="w-20 h-[1px] bg-[#c9a227] mb-12" />
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImage(img.src)}
                className="aspect-square overflow-hidden cursor-pointer"
              >
                <img 
                  src={img.src} 
                  alt={img.alt}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-6"
        >
          <img 
            src={selectedImage} 
            alt="Gallery" 
            className="max-w-full max-h-full object-contain"
          />
        </motion.div>
      )}
    </section>
  );
}

// Videos Section
function Videos() {
  return (
    <section id="videos" className="py-24 md:py-32 px-6 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-[#f5f5f0] mb-4">Videos</h2>
          <div className="w-20 h-[1px] bg-[#c9a227] mb-12" />
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Royal Opera House - La Fille Mal Gardée", date: "October 2024" },
              { title: "Walt Disney Concert Hall - YOLA National Festival", date: "July 2024" },
              { title: "El Sistema Greece - Athens Concert", date: "2023" },
              { title: "Conducting Masterclass with Riccardo Muti", date: "2022" },
            ].map((video, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-video bg-[#1a1a1a] border border-[#222] group-hover:border-[#c9a227] transition-colors flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full border border-[#c9a227] flex items-center justify-center">
                      <svg className="w-6 h-6 text-[#c9a227]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <p className="text-[#f5f5f0]">{video.title}</p>
                    <p className="text-sm text-[#6a6a6a] mt-2">{video.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Schedule Section
function Schedule() {
  const performances = [
    { date: "19 Feb 2026", event: "Classic FM Hall of Fame", venue: "Royal Liverpool Philharmonic", city: "Liverpool, UK" },
    { date: "14, 19, 22, 25, 28, 31 Mar 2026", event: "Madama Butterfly", venue: "Lyric Opera", city: "Chicago, USA" },
    { date: "15, 16 Apr 2026", event: "New York Philharmonic", venue: "Lincoln Center", city: "New York, USA" },
  ];

  return (
    <section id="schedule" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-[#f5f5f0] mb-4">Schedule</h2>
          <div className="w-20 h-[1px] bg-[#c9a227] mb-12" />
          
          <div className="space-y-6">
            {performances.map((perf, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col md:flex-row md:items-center gap-4 p-6 border-l-2 border-[#c9a227] hover:bg-[#0f0f0f] transition-colors"
              >
                <div className="md:w-48 flex-shrink-0">
                  <span className="text-[#c9a227] font-medium">{perf.date}</span>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl text-[#f5f5f0] font-serif">{perf.event}</h3>
                  <p className="text-[#6a6a6a]">{perf.venue}</p>
                </div>
                <div className="md:w-40 flex-shrink-0 text-right">
                  <span className="text-[#6a6a6a]">{perf.city}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Contact Section
function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-[#0f0f0f]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-[#f5f5f0] mb-4">Get in Touch</h2>
          <div className="w-20 h-[1px] bg-[#c9a227] mb-12 mx-auto" />
          
          <p className="text-lg text-[#6a6a6a] mb-12">
            For booking inquiries, press, or any other information, please contact:
          </p>

          <div className="space-y-4">
            <a 
              href="mailto:jose@joseangelsalazar.com"
              className="block text-2xl text-[#f5f5f0] hover:text-[#c9a227] transition-colors"
            >
              jose@joseangelsalazar.com
            </a>
            
            <div className="flex justify-center gap-6 pt-8">
              {["Instagram", "Twitter", "YouTube"].map((social) => (
                <a 
                  key={social}
                  href="#"
                  className="text-[#6a6a6a] hover:text-[#c9a227] transition-colors uppercase tracking-wider text-sm"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-[#222]">
            <p className="text-sm text-[#6a6a6a]">
              For promoter inquiries, please contact<br />
              <span className="text-[#f5f5f0]">James Brown Management</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-[#222]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[#6a6a6a] text-sm">
          © 2026 José Salazar. All rights reserved.
        </p>
        <p className="text-[#6a6a6a] text-sm">
          Photo by <span className="text-[#f5f5f0]">Lope Valles</span>
        </p>
      </div>
    </footer>
  );
}

// Main Page
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navigation />
      <Hero />
      <Biography />
      <Education />
      <Gallery />
      <Videos />
      <Schedule />
      <Contact />
      <Footer />
    </main>
  );
}
