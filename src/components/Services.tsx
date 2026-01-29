import { motion } from "framer-motion";
import { 
  FolderOpen, 
  FileText, 
  BookOpen, 
  FileType, 
  Printer, 
  Presentation, 
  FileUser,
  Clock
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    icon: FolderOpen,
    title: "Project Structure Guidance",
    description: "Get proper structure and formatting guidance for your engineering projects",
    price: "₹30",
  },
  {
    icon: FileText,
    title: "Lab Report Formatting",
    description: "Professional formatting for your lab reports with proper headings and layout",
    price: "₹30",
  },
  {
    icon: BookOpen,
    title: "Viva Preparation Notes",
    description: "Concise notes to help you prepare for your project viva",
    price: "₹30",
  },
  {
    icon: FileType,
    title: "Handwritten to PDF Typing",
    description: "Convert your handwritten notes into clean, typed digital documents",
    price: "₹30",
  },
  {
    icon: Printer,
    title: "A4 Printout Service",
    description: "Quality printing service for all your academic documents",
    price: "₹1/page",
  },
  {
    icon: Presentation,
    title: "PPT for Seminar",
    description: "Professional PowerPoint presentations for your seminar topics",
    price: "₹30",
  },
  {
    icon: FileUser,
    title: "Resume Formatting",
    description: "Clean, professional resume formatting for internships and placements",
    price: "₹30",
  },
  {
    icon: Clock,
    title: "Urgent Delivery",
    description: "Need it fast? Get priority processing for urgent requests",
    price: "+₹30",
    isAddon: true,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const Services = () => {
  return (
    <section id="services" className="py-20 bg-background">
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
            Our Services
          </Badge>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Academic Support Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Quality academic assistance at student-friendly prices. We help you present your work professionally.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Card className={`h-full shadow-card hover:shadow-elevated transition-shadow duration-300 ${service.isAddon ? 'border-primary/30 bg-primary/5' : ''}`}>
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${service.isAddon ? 'gradient-primary' : 'bg-primary/10'}`}>
                    <service.icon className={`w-6 h-6 ${service.isAddon ? 'text-primary-foreground' : 'text-primary'}`} />
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg font-semibold text-foreground">
                      {service.title}
                    </CardTitle>
                    <Badge variant={service.isAddon ? "default" : "secondary"} className="shrink-0">
                      {service.price}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
