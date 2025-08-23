import { Button } from "@/components/ui/button";
import { Images } from "lucide-react";

export default function GallerySection() {
  const installations = [
    {
      image: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      title: "Villa i Göteborg",
      description: "32 paneler, 12.8 kW system",
      alt: "Solpaneler på rött villa tak i svensk förort"
    },
    {
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      title: "Villa i Stockholm",
      description: "28 paneler, 11.2 kW system",
      alt: "Modern svensk villa med integrerade solpaneler"
    },
    {
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      title: "Företag i Malmö",
      description: "200 paneler, 80 kW system",
      alt: "Stor kommersiell solpanelsinstallation på industribyggnad"
    },
    {
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      title: "Gård i Västergötland",
      description: "48 paneler, 19.2 kW system",
      alt: "Solpaneler på gul trävilla i svensk landsbygd"
    },
    {
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      title: "Bostadsrättsförening",
      description: "120 paneler, 48 kW system",
      alt: "Solpaneler på flerfamiljshus i svensk stad"
    },
    {
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      title: "Solpark i Skåne",
      description: "500 paneler, 200 kW system",
      alt: "Markinstallation av solpaneler på öppen mark"
    }
  ];

  const showMoreProjects = () => {
    // TODO: Implement gallery modal or navigation to full gallery page
    alert('Visa fler projekt - implementera galleri');
  };

  return (
    <section id="installationer" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Våra Installationer</h2>
          <p className="text-xl text-gray-600">Se exempel på våra professionella solpanelsinstallationer över hela Sverige</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {installations.map((installation, index) => (
            <div key={index} className="relative group overflow-hidden rounded-2xl shadow-lg">
              <img 
                src={installation.image}
                alt={installation.alt}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-green-dark bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
                <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-xl font-bold mb-2">{installation.title}</h3>
                  <p>{installation.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button
            onClick={showMoreProjects}
            className="bg-green-primary hover:bg-green-accent text-white font-semibold py-4 px-8 shadow-lg hover:shadow-xl transition-all duration-300"
            data-testid="button-show-more-projects"
          >
            <Images className="mr-2 h-4 w-4" />
            Se Fler Projekt
          </Button>
        </div>
      </div>
    </section>
  );
}
