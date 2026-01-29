import { GraduationCap, MessageCircle, Mail, MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const Footer = () => {
  const whatsappLink = "https://wa.me/919999999999?text=Hi!%20I%20need%20academic%20support%20services";

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg">StudyBuddyHub</span>
            </div>
            <p className="text-background/70 text-sm">
              Your trusted academic support partner. Helping RKMGEC students present their best work.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <a href="#services" className="hover:text-background transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="mailto:redmark223@gmail.com?subject=Order%20Request%20-%20StudyBuddyHub" className="hover:text-background transition-colors">
                  Order Now
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:redmark223@gmail.com" className="hover:text-background transition-colors">
                  redmark223@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-background transition-colors">
                  WhatsApp Order
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>RKMGEC Campus, Purulia</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="bg-background/20 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/60">
          <p>© 2025 StudyBuddyHub. All rights reserved.</p>
          <p>Serving Ramkrishna Mahato Government Engineering College Students</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
