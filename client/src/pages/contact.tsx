import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Heart, ArrowLeft, Phone, Mail, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Footer } from "@/components/Footer";

export default function Contact() {
  const { toast } = useToast();

  const handleSend = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const message = formData.get('message') as string;
    
    // Construct mailto link
    const subject = `Inquiry from ${name || 'Website Visitor'}`;
    const body = `${message}\n\nName: ${name}`;
    window.location.href = `mailto:roserywomensclinic@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    toast({
      title: "Opening Email Client",
      description: "We are redirecting you to your email app to send the message.",
    });
  };

  // Bubble configuration
  const bubbles = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    size: Math.random() * 100 + 50, // 50px to 150px
    x: Math.random() * 100, // 0% to 100%
    y: Math.random() * 100, // 0% to 100%
    duration: Math.random() * 10 + 10, // 10s to 20s
    delay: Math.random() * 5,
  }));

  return (
    <div className="min-h-screen flex flex-col font-serif relative overflow-hidden bg-pink-50">
      {/* Moving Subtle Bubbles Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {bubbles.map((bubble) => (
          <motion.div
            key={bubble.id}
            className="absolute rounded-full bg-pink-300/30 blur-xl"
            style={{
              width: bubble.size,
              height: bubble.size,
              left: `${bubble.x}%`,
              top: `${bubble.y}%`,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, 50, -50, 0],
              scale: [1, 1.2, 0.9, 1],
            }}
            transition={{
              duration: bubble.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: bubble.delay,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/60 backdrop-blur-md supports-[backdrop-filter]:bg-white/40">
        <div className="container flex h-16 items-center justify-between mx-auto px-4">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <ArrowLeft className="h-6 w-6 text-primary stroke-[3]" />
              <span className="text-xl font-heading font-black text-foreground hover:bg-pink-200/50 px-2 rounded transition-colors">Back to Home</span>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-pink-200">
              <Heart className="h-6 w-6 text-white fill-white" />
            </div>
          </div>
        </div>
      </header>

      <Section className="flex-1 flex flex-col justify-center relative z-10">
        <div className="max-w-5xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-10">
            <div>
              <h1 className="text-6xl md:text-7xl font-serif font-black mb-8 text-foreground italic leading-tight">
                Get in <span className="text-primary bg-pink-200/50 px-2 rounded-lg">Touch</span>
              </h1>
              <p className="text-2xl font-black leading-relaxed text-foreground/80 bg-pink-100/50 p-4 rounded-2xl backdrop-blur-sm inline-block">
                We are here to listen and help. Reach out to us for a confidential conversation about your options.
              </p>
            </div>

            <div className="space-y-6">
              <a 
                href="https://wa.me/27677903868" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-6 p-6 rounded-3xl bg-white/40 hover:bg-white/60 border-2 border-pink-200/50 transition-all cursor-pointer group hover:scale-[1.02] hover:shadow-xl hover:shadow-pink-100"
              >
                <div className="h-16 w-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Phone className="h-8 w-8 text-white fill-white" />
                </div>
                <div>
                  <p className="font-black text-primary uppercase tracking-widest text-sm mb-1">WhatsApp & Call</p>
                  <p className="text-3xl font-serif font-black bg-pink-200/30 px-2 -ml-2 rounded">067 790 3868</p>
                </div>
              </a>
              
              <a 
                href="mailto:roserywomensclinic@gmail.com"
                className="flex items-center gap-6 p-6 rounded-3xl bg-white/40 hover:bg-white/60 border-2 border-pink-200/50 transition-all cursor-pointer group hover:scale-[1.02] hover:shadow-xl hover:shadow-pink-100"
              >
                <div className="h-16 w-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Mail className="h-8 w-8 text-white fill-white" />
                </div>
                <div>
                  <p className="font-black text-primary uppercase tracking-widest text-sm mb-1">Email Us</p>
                  <p className="text-2xl font-serif font-black bg-pink-200/30 px-2 -ml-2 rounded truncate max-w-[250px] md:max-w-none">roserywomensclinic@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-6 p-6 rounded-3xl bg-white/40 border-2 border-pink-200/50">
                <div className="h-16 w-16 bg-primary rounded-full flex items-center justify-center shadow-lg">
                  <MapPin className="h-8 w-8 text-white fill-white" />
                </div>
                <div>
                  <p className="font-black text-primary uppercase tracking-widest text-sm mb-1">Visit Us</p>
                  <p className="text-3xl font-serif font-black bg-pink-200/30 px-2 -ml-2 rounded">South Africa</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-2xl p-8 md:p-12 rounded-[2.5rem] shadow-2xl border-2 border-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-pink-300/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
            
            <h2 className="text-4xl font-serif font-black mb-8 text-foreground relative">
              <span className="bg-pink-200/50 px-2 rounded">Send a Message</span>
            </h2>
            <form className="space-y-8 relative" onSubmit={handleSend}>
              <div className="space-y-3">
                <label className="text-sm font-black tracking-widest uppercase text-primary ml-1">Your Name</label>
                <input 
                  name="name"
                  className="w-full p-5 rounded-2xl border-2 border-pink-100 bg-white/60 focus:ring-4 focus:ring-pink-200 focus:border-primary/50 outline-none transition-all placeholder:text-muted-foreground/50 font-serif text-xl font-bold" 
                  placeholder="Jane Doe (Optional)" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-black tracking-widest uppercase text-primary ml-1">Your Message</label>
                <textarea 
                  name="message"
                  required
                  className="w-full p-5 rounded-2xl border-2 border-pink-100 bg-white/60 h-48 focus:ring-4 focus:ring-pink-200 focus:border-primary/50 outline-none transition-all resize-none placeholder:text-muted-foreground/50 font-serif text-xl font-bold" 
                  placeholder="How can we help you today?" 
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-xl h-16 rounded-2xl shadow-xl shadow-primary/30 transition-all hover:scale-[1.02] font-black uppercase tracking-widest">
                Send via Email
              </Button>
            </form>
          </div>
        </div>
      </Section>
      <Footer />
    </div>
  );
}
