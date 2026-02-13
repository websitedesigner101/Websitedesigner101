import { Phone, Mail, MapPin, Heart, Clock, Facebook, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="animate-aurora pt-20 pb-10 border-t border-primary/10 mt-20">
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
  );
}
