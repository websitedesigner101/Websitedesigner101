import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Heart, ArrowLeft, Phone, Mail, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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

  return (
    <div className="min-h-screen flex flex-col animate-aurora font-serif">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between mx-auto px-4">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <ArrowLeft className="h-5 w-5 text-primary" />
              <span className="text-lg font-heading font-medium text-foreground">Back to Home</span>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
              <Heart className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
      </header>

      <Section className="flex-1 flex flex-col justify-center">
        <div className="max-w-5xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl md:text-6xl font-serif font-medium mb-6 text-foreground italic">
                Get in <span className="text-primary">Touch</span>
              </h1>
              <p className="text-xl font-light leading-relaxed text-muted-foreground">
                We are here to listen and help. Reach out to us for a confidential conversation about your options.
              </p>
            </div>

            <div className="space-y-6">
              <a 
                href="https://wa.me/27677903868" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-6 p-4 rounded-2xl hover:bg-white/50 transition-all cursor-pointer group"
              >
                <div className="h-14 w-14 bg-green-500/10 rounded-full flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                  <Phone className="h-7 w-7 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-muted-foreground uppercase tracking-wide text-xs">WhatsApp & Call</p>
                  <p className="text-2xl font-serif">067 790 3868</p>
                </div>
              </a>
              
              <a 
                href="mailto:roserywomensclinic@gmail.com"
                className="flex items-center gap-6 p-4 rounded-2xl hover:bg-white/50 transition-all cursor-pointer group"
              >
                <div className="h-14 w-14 bg-blue-500/10 rounded-full flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                  <Mail className="h-7 w-7 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-muted-foreground uppercase tracking-wide text-xs">Email Us</p>
                  <p className="text-xl font-serif">roserywomensclinic@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-6 p-4 rounded-2xl">
                <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-muted-foreground uppercase tracking-wide text-xs">Visit Us</p>
                  <p className="text-xl font-serif">South Africa</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-xl p-8 md:p-10 rounded-[2rem] shadow-2xl border border-white/50">
            <h2 className="text-3xl font-serif mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={handleSend}>
              <div className="space-y-2">
                <label className="text-sm font-medium tracking-wide uppercase text-muted-foreground ml-1">Your Name</label>
                <input 
                  name="name"
                  className="w-full p-4 rounded-xl border-none bg-white/50 focus:ring-2 focus:ring-primary/30 outline-none transition-all placeholder:text-muted-foreground/50 font-serif" 
                  placeholder="Jane Doe (Optional)" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium tracking-wide uppercase text-muted-foreground ml-1">Your Message</label>
                <textarea 
                  name="message"
                  required
                  className="w-full p-4 rounded-xl border-none bg-white/50 h-40 focus:ring-2 focus:ring-primary/30 outline-none transition-all resize-none placeholder:text-muted-foreground/50 font-serif" 
                  placeholder="How can we help you today?" 
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-lg h-14 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-[1.02]">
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
