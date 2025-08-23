import { Earth, TrendingUp, Home } from "lucide-react";

export default function BenefitsSection() {
  const benefits = [
    {
      icon: Earth,
      title: "Miljövänlig",
      description: "Minska ditt koldioxidavtryck med upp till 90%. En genomsnittlig villa kan spara 4 ton CO2 per år - motsvarande att plantera 100 träd."
    },
    {
      icon: TrendingUp,
      title: "Ekonomisk Vinst",
      description: "Återbetalningstid på 8-12 år, därefter 15+ år av gratis el. Öka fastighetsvärdet med 200,000-400,000 kr."
    },
    {
      icon: Home,
      title: "Energioberoende",
      description: "Bli oberoende av stigande elpriser. Producera din egen rena energi och sälja överskott tillbaka till nätet."
    }
  ];

  return (
    <section id="fordelar" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Varför Välja Solenergi?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Solenergi är inte bara bra för miljön - det är också den smartaste ekonomiska investeringen du kan göra för ditt hem eller företag.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-green-light rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-green-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <benefit.icon className="text-white h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
              <p className="text-gray-700 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
        
        {/* Large environmental impact image */}
        <div className="relative rounded-3xl overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=400" 
            alt="Förnybar energi landskap med vindkraftverk och solpaneler" 
            className="w-full h-64 md:h-80 object-cover"
          />
          <div className="absolute inset-0 bg-green-dark bg-opacity-60 flex items-center justify-center">
            <div className="text-center text-white">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Sveriges Gröna Framtid</h3>
              <p className="text-xl max-w-2xl">Tillsammans skapar vi en hållbar framtid för kommande generationer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
