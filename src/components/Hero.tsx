import { motion } from "framer-motion";
import { MessageCircle, GraduationCap, FileText, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const whatsappLink = "https://wa.me/919999999999?text=Hi!%20I%20need%20academic%20support%20services";

  return (
    <section className="relative min-h-screen gradient-hero overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container relative z-10 flex flex-col items-center justify-center min-h-screen py-20 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-primary/10 text-primary text-sm font-medium"
        >
          <GraduationCap className="w-4 h-4" />
          Serving RKMGEC Students
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground max-w-4xl leading-tight"
        >
          Your Academic Support Partner at{" "}
          <span className="text-primary">RKMGEC</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl"
        >
          Project Guidance, Lab Report Formatting, Printing & Student Documentation Help — all at affordable prices.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mt-10"
        >
          <Button
            size="lg"
            className="gradient-primary text-primary-foreground px-8 py-6 text-lg font-semibold shadow-elevated hover:opacity-90 transition-opacity"
            asChild
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5 mr-2" />
              Order on WhatsApp
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="px-8 py-6 text-lg font-semibold border-2"
            asChild
          >
            <a href="#services">View Services</a>
          </Button>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-border"
        >
          <div className="flex flex-col items-center gap-2">
            <FileText className="w-6 h-6 text-primary" />
            <span className="text-2xl font-bold text-foreground">₹30</span>
            <span className="text-sm text-muted-foreground">Base Price</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Printer className="w-6 h-6 text-primary" />
            <span className="text-2xl font-bold text-foreground">₹1</span>
            <span className="text-sm text-muted-foreground">Per Print</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <MessageCircle className="w-6 h-6 text-primary" />
            <span className="text-2xl font-bold text-foreground">24hr</span>
            <span className="text-sm text-muted-foreground">Delivery</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
