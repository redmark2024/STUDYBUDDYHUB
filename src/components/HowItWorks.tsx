import { motion } from "framer-motion";
import { MessageSquare, FileCheck, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Send Your Details",
    description: "Share your content, requirements, and any specific guidelines on WhatsApp",
  },
  {
    number: "02",
    icon: FileCheck,
    title: "We Format & Prepare",
    description: "Our team formats, structures, and prepares your documents professionally",
  },
  {
    number: "03",
    icon: Download,
    title: "Get Your Document",
    description: "Receive your polished PDF or pick up your printed copy from campus",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4 px-4 py-1">
            How It Works
          </Badge>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Simple 3-Step Process
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Getting your documents ready has never been easier. Just follow these simple steps.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-border" />
              )}

              <div className="relative flex flex-col items-center text-center">
                {/* Step number & icon */}
                <div className="relative z-10 mb-6">
                  <div className="w-32 h-32 rounded-full bg-card shadow-card flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center">
                      <step.icon className="w-10 h-10 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center text-sm font-bold">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground max-w-xs">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
