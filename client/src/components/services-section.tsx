import { Home, Building, Battery, Wrench } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: Home,
      title: "Solpaneler för Villa",
      description: "Skräddarsydda lösningar för enfamiljshus. Från 50,000 kr inklusive installation och 25 års garanti."
    },
    {
      icon: Building,
      title: "Företagsinstallationer",
      description: "Storskaliga solpanelsystem för företag. ROI på 6-8 år och betydande kostnadsbesparingar."
    },
    {
      icon: Battery,
      title: "Energilagring",
      description: "Batterilösningar för att lagra överskottsenergi. Maximera självförsörjning och energisäkerhet."
    },
    {
      icon: Wrench,
      title: "Service & Underhåll",
      description: "Kontinuerlig övervakning och underhåll för optimal prestanda genom hela systemets livslängd."
    }
  ];

  return (
    <section id="tjanster" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Våra Tjänster</h2>
          <p className="text-xl text-gray-600">Kompletta solenergilösningar från konsultation till installation och service</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="space-y-8">
              {services.map((service, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <service.icon className="text-white h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-700">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Kommersiell solpanelsinstallation på företagsbyggnad" 
              className="rounded-2xl shadow-xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
