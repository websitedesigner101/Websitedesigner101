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
import { Phone, Mail, MapPin, CheckCircle, Heart, Shield, Clock, Pill, Stethoscope, Sparkles } from "lucide-react";

export default function Home() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col animate-aurora">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between mx-auto px-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
              <Heart className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-heading font-bold text-primary">Rosery Womens Clinic</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </nav>
          <Button onClick={scrollToContact} size="sm" className="hidden md:inline-flex bg-primary hover:bg-primary/90">
            Book Appointment
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
          <img 
            src="/hero-doctor.png" 
            alt="Doctor in clinic" 
            className="w-full h-full object-cover object-center opacity-80"
          />
        </div>
        
        <Section className="relative z-20 pt-20 pb-32 md:pt-32 md:pb-40">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground tracking-tight leading-tight">
              Safe & Confidential <br/>
              <span className="text-primary">Womens Health Care</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed font-light">
              We provide professional, private, and safe abortion services. Our registered medical professionals are here to support you with care and understanding.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={scrollToContact} size="lg" className="bg-primary hover:bg-primary/90 text-lg h-12 px-8 shadow-lg shadow-primary/20">
                Contact Us Now
              </Button>
              <Button variant="outline" size="lg" className="text-lg h-12 px-8 border-primary/20 hover:bg-primary/5 text-primary">
                Learn More
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Shield className="h-4 w-4 text-primary" />
              <span>100% Confidential & Private</span>
            </div>
          </div>
        </Section>
      </div>

      {/* Introduction */}
      <Section id="about">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Rosery Womens Abortion Clinic</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-lg font-light">
              <p>
                Terminate a pregnancy using Abortion Pills or Surgical Abortions at our private abortion clinic at Rosery Abortions Clinic in South Africa.
              </p>
              <p>
                Are you considering an abortion? Get in touch with our medical team for pre-abortion counselling to help you understand your options. We provide confidential abortion services because we understand the need for confidentiality and have a legal duty to protect your privacy.
              </p>
              <p>
                Our Central Abortions Clinic adheres to professional medical procedures and provides reliable after-care services for all our clients.
              </p>
            </div>
          </div>
          <div className="bg-white/50 backdrop-blur-sm p-8 rounded-3xl relative overflow-hidden border border-white/40 shadow-sm">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
             <div className="relative z-10 space-y-6">
               <div className="flex items-start gap-4">
                 <div className="h-10 w-10 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                   <Shield className="h-6 w-6 text-primary" />
                 </div>
                 <div>
                   <h3 className="font-bold text-lg mb-1">Safe & Tested</h3>
                   <p className="text-sm text-muted-foreground">We only use safe and tested drugs administered by registered professionals.</p>
                 </div>
               </div>
               <div className="flex items-start gap-4">
                 <div className="h-10 w-10 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                   <Clock className="h-6 w-6 text-primary" />
                 </div>
                 <div>
                   <h3 className="font-bold text-lg mb-1">Quick Procedure</h3>
                   <p className="text-sm text-muted-foreground">Quick and pain-free options available depending on pregnancy length.</p>
                 </div>
               </div>
               <div className="flex items-start gap-4">
                 <div className="h-10 w-10 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                   <Heart className="h-6 w-6 text-primary" />
                 </div>
                 <div>
                   <h3 className="font-bold text-lg mb-1">Caring Staff</h3>
                   <p className="text-sm text-muted-foreground">We are here to help you without judgment.</p>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section id="services" className="bg-white/40 backdrop-blur-sm rounded-3xl mx-4 md:mx-auto max-w-7xl my-8">
        <div className="text-center max-w-2xl mx-auto mb-16 pt-8">
          <h2 className="text-3xl font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground">
            We provide comprehensive reproductive health services tailored to your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 pb-8">
          {[
            {
              title: "Medical Abortion (Pills)",
              desc: "If you need to have an abortion in the comfort of your home, order our abortion pills. Suitable for early pregnancy.",
              icon: Pill
            },
            {
              title: "Surgical Abortion",
              desc: "Performed in a controlled medical environment. A quicker procedure for those who prefer it or for later trimesters.",
              icon: Stethoscope
            },
            {
              title: "Womb Cleaning",
              desc: "Professional womb cleaning services and after-care to ensure your health and safety following any procedure.",
              icon: Sparkles
            }
          ].map((service, i) => (
            <Card key={i} className="border-none shadow-md hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm hover:-translate-y-1">
              <CardHeader>
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl text-foreground font-semibold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed text-muted-foreground/80 font-normal">
                  {service.desc}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="border-none bg-white/50 rounded-xl px-4">
              <AccordionTrigger className="text-left text-lg font-medium hover:no-underline hover:text-primary">Is having an abortion safe?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-4">
                Yes. Having an abortion is safe, and very few women experience complications. Having an abortion poses fewer risks to a woman than going through pregnancy and birth. We only use safe methods administered by professionals.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-none bg-white/50 rounded-xl px-4">
              <AccordionTrigger className="text-left text-lg font-medium hover:no-underline hover:text-primary">Will it affect my ability to get pregnant later?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-4">
                Uncomplicated abortion poses virtually no risk to a woman's future reproductive health, as shown by numerous studies. There is no proven connection between abortion and future infertility or pregnancy complications.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-none bg-white/50 rounded-xl px-4">
              <AccordionTrigger className="text-left text-lg font-medium hover:no-underline hover:text-primary">Medical vs Surgical: Which should I choose?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-4">
                The choice is personal. Medical abortion (pills) allows you to experience it in the privacy of your home and is often preferred for early pregnancy. Surgical abortion is quicker, performed in a clinic with one visit, and preferred by those who want the procedure done under medical supervision immediately.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" className="bg-primary text-primary-foreground rounded-t-[3rem] mt-12 pb-24">
        <div className="grid md:grid-cols-2 gap-12 pt-12">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-white">Get In Touch</h2>
            <p className="mb-8 text-primary-foreground/90 text-lg font-light">
              We are here to help you. Contact us for a confidential consultation or to book an appointment.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-white/20 transition-colors">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-medium text-primary-foreground/70">Call or WhatsApp</p>
                  <p className="text-xl font-bold">067 790 3868</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-white/20 transition-colors">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-medium text-primary-foreground/70">Email Us</p>
                  <p className="text-xl font-bold">roserywomensclinic@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-white/20 transition-colors">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-medium text-primary-foreground/70">Location</p>
                  <p className="text-xl font-bold">South Africa</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-2xl text-foreground shadow-xl">
             <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
               <div>
                 <label className="block text-sm font-medium mb-1 ml-1">Name (Optional)</label>
                 <input className="w-full p-3 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Your name" />
               </div>
               <div>
                 <label className="block text-sm font-medium mb-1 ml-1">Phone Number</label>
                 <input className="w-full p-3 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Your phone number" />
               </div>
               <div>
                 <label className="block text-sm font-medium mb-1 ml-1">Message</label>
                 <textarea className="w-full p-3 rounded-xl border bg-background h-32 focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none" placeholder="How can we help you?" />
               </div>
               <Button className="w-full bg-primary hover:bg-primary/90 text-lg h-12 rounded-xl shadow-lg shadow-primary/20">
                 Send Message
               </Button>
               <p className="text-xs text-center text-muted-foreground mt-4">
                 Your information is kept 100% confidential.
               </p>
             </form>
          </div>
        </div>
      </Section>

      <footer className="bg-background py-8 text-center text-muted-foreground text-sm border-t">
        <p>© {new Date().getFullYear()} Rosery Womens Clinic. All rights reserved.</p>
        <p className="mt-2">Proudly created with care.</p>
      </footer>
    </div>
  );
}
