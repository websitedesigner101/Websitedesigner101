import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Phone, Mail, MapPin, Heart, Shield, Clock, Pill, Stethoscope, Sparkles, Facebook, Twitter, Instagram } from "lucide-react";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const scrollToContact = () => {
    // Navigate to contact page instead of scrolling
    window.location.href = '/contact';
  };

  const images = [
    ...Array.from({ length: 10 }, (_, i) => `/pregnant-woman_${i + 1}.jpg`),
    ...Array.from({ length: 10 }, (_, i) => `/abortion-pills_${i + 1}.jpg`),
    ...Array.from({ length: 9 }, (_, i) => `/doctor-consult_${i + 1}.jpg`),
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col animate-aurora">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between mx-auto px-4">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
                <Heart className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-heading font-black text-primary tracking-wide">Rosery Womens Clinic</span>
            </div>
          </Link>
          <nav className="hidden md:flex gap-6 text-sm font-bold tracking-wide">
            <a href="#services" className="hover:text-primary transition-colors uppercase">Services</a>
            <a href="#about" className="hover:text-primary transition-colors uppercase">About</a>
            <a href="#faq" className="hover:text-primary transition-colors uppercase">FAQ</a>
            <Link href="/contact" className="hover:text-primary transition-colors uppercase">Contact</Link>
          </nav>
          <Link href="/contact">
            <Button size="sm" className="hidden md:inline-flex bg-primary hover:bg-primary/90 font-bold uppercase tracking-wider">
              Book Appointment
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden min-h-[700px] flex items-center">
         <Section className="relative z-20 pt-20 pb-20 md:pt-32 md:pb-32 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h1 className="text-5xl md:text-7xl font-black mb-6 text-foreground tracking-tight leading-tight drop-shadow-sm">
              Safe & Confidential <br/>
              <span className="text-primary italic">Womens Health Care</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground font-bold mb-8 leading-relaxed max-w-xl">
              We provide professional, private, and safe abortion services. Our registered medical professionals are here to support you with care and understanding.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-xl h-14 px-10 shadow-xl shadow-primary/30 font-black uppercase tracking-wide transform hover:scale-105 transition-all">
                  Contact Us Now
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="text-xl h-14 px-10 border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white uppercase tracking-wide">
                Learn More
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-2 text-base font-bold text-primary">
              <Shield className="h-5 w-5 fill-primary/20" />
              <span className="uppercase tracking-widest">100% Confidential & Private</span>
            </div>
          </div>

          {/* New Modern Card Layout for Image Carousel */}
          <div className="order-1 md:order-2">
            <div className="relative bg-white p-6 rounded-[2.5rem] shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-500 border border-white/50 backdrop-blur-sm">
               <div className="aspect-[4/5] md:aspect-square relative overflow-hidden rounded-3xl bg-gray-100">
                  <AnimatePresence mode="popLayout">
                    <motion.img 
                      key={currentImageIndex}
                      src={images[currentImageIndex]} 
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      alt="Rosery Clinic" 
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                  </AnimatePresence>
                  
                  {/* Floating badge */}
                  <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md py-3 px-6 rounded-2xl shadow-lg border border-white">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm font-black text-foreground uppercase tracking-wider">Open Now</span>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </Section>
      </div>

      {/* Introduction */}
      <Section id="about">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-black mb-6 text-primary drop-shadow-sm">Rosery Womens Abortion Clinic</h2>
            <div className="space-y-6 text-foreground leading-relaxed text-xl font-bold">
              <p>
                Terminate a pregnancy using <span className="text-primary font-black bg-primary/10 px-1 rounded">Abortion Pills</span> or <span className="text-primary font-black bg-primary/10 px-1 rounded">Surgical Abortions</span> at our private abortion clinic at <span className="text-primary font-black">Rosery Abortions Clinic</span> in South Africa.
              </p>
              <p>
                Are you considering an abortion? Get in touch with our <span className="text-primary font-black">medical team</span> for pre-abortion counselling to help you understand your options. We provide <span className="text-primary font-black bg-primary/10 px-1 rounded">confidential abortion services</span> because we understand the need for confidentiality and have a legal duty to protect your privacy.
              </p>
              <p>
                Our Central Abortions Clinic adheres to <span className="text-primary font-black">professional medical procedures</span> and provides <span className="text-primary font-black">reliable after-care services</span> for all our clients.
              </p>
            </div>
          </div>
          <div className="bg-white/50 backdrop-blur-sm p-8 rounded-3xl relative overflow-hidden border-2 border-white/60 shadow-xl">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
             <div className="relative z-10 space-y-8">
               <div className="flex items-start gap-4">
                 <div className="h-12 w-12 bg-white rounded-xl shadow-md flex items-center justify-center shrink-0 border border-primary/20">
                   <Shield className="h-7 w-7 text-primary" />
                 </div>
                 <div>
                   <h3 className="font-black text-xl mb-1 text-primary">Safe & Tested</h3>
                   <p className="text-base font-bold text-muted-foreground">We only use safe and tested drugs administered by registered professionals.</p>
                 </div>
               </div>
               <div className="flex items-start gap-4">
                 <div className="h-12 w-12 bg-white rounded-xl shadow-md flex items-center justify-center shrink-0 border border-primary/20">
                   <Clock className="h-7 w-7 text-primary" />
                 </div>
                 <div>
                   <h3 className="font-black text-xl mb-1 text-primary">Quick Procedure</h3>
                   <p className="text-base font-bold text-muted-foreground">Quick and pain-free options available depending on pregnancy length.</p>
                 </div>
               </div>
               <div className="flex items-start gap-4">
                 <div className="h-12 w-12 bg-white rounded-xl shadow-md flex items-center justify-center shrink-0 border border-primary/20">
                   <Heart className="h-7 w-7 text-primary" />
                 </div>
                 <div>
                   <h3 className="font-black text-xl mb-1 text-primary">Caring Staff</h3>
                   <p className="text-base font-bold text-muted-foreground">We are here to help you without judgment.</p>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section id="services" className="bg-white/40 backdrop-blur-md rounded-3xl mx-4 md:mx-auto max-w-7xl my-8 border border-white/50 shadow-2xl">
        <div className="text-center max-w-2xl mx-auto mb-16 pt-12">
          <h2 className="text-4xl font-black mb-4 text-primary">Our Services</h2>
          <p className="text-foreground text-xl font-bold">
            We provide comprehensive reproductive health services tailored to your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 pb-12 px-8">
          {[
            {
              title: "Medical Abortion (Pills)",
              desc: "If you need to have an abortion in the comfort of your home, order our abortion pills. Suitable for early pregnancy.",
              icon: Pill,
              link: "/services/medical-abortion"
            },
            {
              title: "Surgical Abortion",
              desc: "Performed in a controlled medical environment. A quicker procedure for those who prefer it or for later trimesters.",
              icon: Stethoscope,
              link: "/services/surgical-abortion"
            },
            {
              title: "Womb Cleaning",
              desc: "Professional womb cleaning services and after-care to ensure your health and safety following any procedure.",
              icon: Sparkles,
              link: "/services/womb-cleaning"
            }
          ].map((service, i) => (
            <Link key={i} href={service.link}>
              <Card className="border-2 border-transparent hover:border-primary/30 shadow-lg hover:shadow-2xl transition-all duration-300 bg-white/70 backdrop-blur-sm hover:-translate-y-2 cursor-pointer group h-full">
                <CardHeader>
                  <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-inner">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-2xl text-foreground font-black group-hover:text-primary transition-colors">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-lg leading-relaxed text-muted-foreground font-bold">
                    {service.desc}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <h2 className="text-4xl font-black mb-8 text-center text-primary">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="border-none bg-white/60 rounded-xl px-6 py-2 shadow-sm">
              <AccordionTrigger className="text-left text-xl font-black hover:no-underline text-foreground hover:text-primary transition-colors">Is having an abortion safe?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-lg font-bold leading-relaxed pb-4">
                Yes. Having an abortion is safe, and very few women experience complications. Having an abortion poses fewer risks to a woman than going through pregnancy and birth. We only use safe methods administered by professionals.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-none bg-white/60 rounded-xl px-6 py-2 shadow-sm">
              <AccordionTrigger className="text-left text-xl font-black hover:no-underline text-foreground hover:text-primary transition-colors">Will it affect my ability to get pregnant later?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-lg font-bold leading-relaxed pb-4">
                Uncomplicated abortion poses virtually no risk to a woman's future reproductive health, as shown by numerous studies. There is no proven connection between abortion and future infertility or pregnancy complications.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-none bg-white/60 rounded-xl px-6 py-2 shadow-sm">
              <AccordionTrigger className="text-left text-xl font-black hover:no-underline text-foreground hover:text-primary transition-colors">Medical vs Surgical: Which should I choose?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-lg font-bold leading-relaxed pb-4">
                The choice is personal. Medical abortion (pills) allows you to experience it in the privacy of your home and is often preferred for early pregnancy. Surgical abortion is quicker, performed in a clinic with one visit, and preferred by those who want the procedure done under medical supervision immediately.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </Section>

      {/* Expanded Modern Footer */}
      <footer className="bg-white/80 backdrop-blur-md pt-20 pb-10 border-t border-primary/10 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
                  <Heart className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-heading font-black text-primary tracking-wide">Rosery Womens Clinic</span>
              </div>
              <p className="text-muted-foreground font-bold leading-relaxed">
                Safe, confidential, and professional reproductive health services for women. We are here to support you.
              </p>
              <div className="flex gap-4">
                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer text-primary">
                  <Facebook className="h-5 w-5" />
                </div>
                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer text-primary">
                  <Twitter className="h-5 w-5" />
                </div>
                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer text-primary">
                  <Instagram className="h-5 w-5" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black mb-6 text-foreground">Services</h3>
              <ul className="space-y-4 font-bold text-muted-foreground">
                <li><a href="/services/medical-abortion" className="hover:text-primary transition-colors">Abortion Pills</a></li>
                <li><a href="/services/surgical-abortion" className="hover:text-primary transition-colors">Surgical Procedures</a></li>
                <li><a href="/services/womb-cleaning" className="hover:text-primary transition-colors">Womb Cleaning</a></li>
                <li><a href="#about" className="hover:text-primary transition-colors">Consultations</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-black mb-6 text-foreground">Quick Links</h3>
              <ul className="space-y-4 font-bold text-muted-foreground">
                <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#faq" className="hover:text-primary transition-colors">FAQ</a></li>
                <li><a href="/contact" className="hover:text-primary transition-colors">Book Appointment</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-black mb-6 text-foreground">Contact</h3>
              <ul className="space-y-4 font-bold text-muted-foreground">
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary shrink-0 mt-1" />
                  <span>067 790 3868</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-primary shrink-0 mt-1" />
                  <span>roserywomensclinic@gmail.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0 mt-1" />
                  <span>South Africa</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-primary shrink-0 mt-1" />
                  <span>Mon-Sat: 8am - 6pm<br/>Sun: 9am - 2pm</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary/10 pt-8 text-center">
            <p className="text-muted-foreground font-bold">
              © {new Date().getFullYear()} Rosery Womens Clinic. All rights reserved. <span className="mx-2">•</span> Privacy Policy <span className="mx-2">•</span> Terms of Service
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
