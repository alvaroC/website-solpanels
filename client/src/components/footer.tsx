import { Zap, Facebook, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const services = [
    "Solpaneler för Villa",
    "Företagsinstallationer", 
    "Energilagring",
    "Service & Underhåll"
  ];

  const information = [
    "Om Oss",
    "Våra Projekt",
    "Garanti",
    "FAQ"
  ];

  return (
    <footer className="bg-green-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              <Zap className="text-green-primary mr-2 h-6 w-6" />
              Nortvolt Solar
            </h3>
            <p className="text-green-100 leading-relaxed">
              Sveriges ledande solenergiföretag. Vi skapar en hållbar framtid med ren, förnybar energi för hem och företag.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Tjänster</h4>
            <ul className="space-y-2 text-green-100">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-green-primary transition-colors" data-testid={`footer-service-${index}`}>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Information</h4>
            <ul className="space-y-2 text-green-100">
              {information.map((info, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-green-primary transition-colors" data-testid={`footer-info-${index}`}>
                    {info}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Följ Oss</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="w-10 h-10 bg-green-primary rounded-full flex items-center justify-center hover:bg-green-accent transition-colors" data-testid="social-facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-green-primary rounded-full flex items-center justify-center hover:bg-green-accent transition-colors" data-testid="social-instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-green-primary rounded-full flex items-center justify-center hover:bg-green-accent transition-colors" data-testid="social-linkedin">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
            <p className="text-green-100 text-sm">
              Håll dig uppdaterad med de senaste nyheterna inom solenergi
            </p>
          </div>
        </div>
        
        <div className="border-t border-green-700 mt-12 pt-8 text-center">
          <p className="text-green-100">
            © 2024 Nortvolt Solar. Alla rättigheter förbehållna. | 
            <a href="#" className="hover:text-green-primary transition-colors ml-1" data-testid="footer-privacy">Integritetspolicy</a> | 
            <a href="#" className="hover:text-green-primary transition-colors ml-1" data-testid="footer-terms">Villkor</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
