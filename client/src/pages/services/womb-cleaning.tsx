import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { ArrowLeft, Heart, Sparkles } from "lucide-react";

export default function WombCleaning() {
  return (
    <div className="min-h-screen flex flex-col animate-aurora">
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between mx-auto px-4">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <ArrowLeft className="h-5 w-5 text-primary" />
              <span className="text-lg font-heading font-medium text-foreground">Back to Home</span>
            </div>
          </Link>
          <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
        </div>
      </header>

      <Section className="pt-12 pb-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-8">
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-primary">Womb Cleaning</h1>
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground font-light">
              <p className="first-letter:text-4xl first-letter:font-bold first-letter:mr-1 first-letter:float-left first-letter:text-primary">
                Womb cleaning (D&C) is a procedure often performed after a miscarriage or abortion to ensure the womb is completely clean and healthy.
              </p>
              <p>
                Our professional womb cleaning service helps prevent infection and ensures your reproductive health is maintained. We prioritize your comfort and safety during this gentle procedure.
              </p>
              <div className="bg-white/50 p-6 rounded-2xl border border-primary/10">
                <h3 className="font-bold text-foreground mb-2">Key Benefits:</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Prevents infection</li>
                  <li>Ensures complete recovery</li>
                  <li>Protects future fertility</li>
                  <li>Conducted by specialists</li>
                </ul>
              </div>
              <Link href="/contact">
                <Button size="lg" className="w-full md:w-auto bg-primary hover:bg-primary/90 text-lg h-14 px-8 mt-4">
                  Request Womb Cleaning
                </Button>
              </Link>
            </div>
          </div>
          <div className="order-1 md:order-2 relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-yellow-200/20 rounded-full blur-3xl opacity-50 group-hover:opacity-75 transition-opacity" />
            <img 
              src="/service-cleaning.png" 
              alt="Womb Health Illustration" 
              className="relative rounded-3xl shadow-2xl w-full object-cover aspect-[4/5] md:aspect-square transform group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
