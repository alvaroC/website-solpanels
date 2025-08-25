import AIVoiceWidget from "./ai-voice-widget";
import { Leaf, Coins, Headphones } from "lucide-react";
import emmaImage from "@assets/generated_images/Emma_customer_service_expert_ac3baab8.png";

export default function HeroSection() {
  return (
    <section id="hem" className="relative bg-gradient-to-br from-green-light to-white py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Full-width heading and text */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Sveriges <span className="text-green-primary">Framtid</span> är Solenergi
          </h1>
          <p className="mt-6 text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
            Byt till ren, förnybar energi och spara tusentals kronor årligen. 
            Nortvolt Solar erbjuder kompletta solpanelslösningar för hem och företag i hela Sverige.
          </p>
        </div>
        
        {/* Hero Image - Sveriges Gröna Framtid */}
        <div className="relative rounded-3xl overflow-hidden mb-16">
          <img 
            src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=400" 
            alt="Sveriges Gröna Framtid - Förnybar energi landskap med vindkraftverk och solpaneler" 
            className="w-full h-64 md:h-80 object-cover"
          />
          <div className="absolute inset-0 bg-green-dark bg-opacity-60 flex items-center justify-center">
            <div className="text-center text-white">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Sveriges Framtid är Solenergi</h3>
              <p className="text-xl max-w-2xl">Byt till ren, förnybar energi och spara tusentals kronor årligen. Nortvolt Solar erbjuder kompletta solpanelslösningar för hem och företag i hela Sverige.</p>
            </div>
          </div>
        </div>

        {/* Two-column layout for widget and images */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="text-center lg:text-left">
            {/* AI Voice Agent Widget - Central Placement */}
            <div>
              <AIVoiceWidget />
            </div>
          </div>
          
          <div className="space-y-4">
            {/* Emma - AI Expert Image */}
            <div className="relative">
              <img 
                src={emmaImage}
                alt="Emma - AI Solenergi Expert med headset" 
                className="rounded-2xl shadow-xl w-full h-auto"
              />
              
              {/* Emma Info Card */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 max-w-xs">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-primary rounded-full flex items-center justify-center">
                    <Headphones className="text-white h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Prata med vår expert Emma</p>
                    <p className="text-sm text-gray-600">Klicka på knappen "Start a Call" till vänster</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section divider with title */}
            <div className="text-center py-8 px-4 bg-green-light/30 rounded-xl">
              <h3 className="text-2xl font-bold text-green-primary mb-2">Startpaket för ditt hem: Prata med Emma</h3>
              <div className="w-24 h-1 bg-green-primary mx-auto rounded-full"></div>
              <p className="text-sm text-gray-600 mt-2">Kompletta lösningar för svenska hem</p>
            </div>

            {/* Modern solar installation on Swedish house */}
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Moderna solpaneler på svenskt villa tak" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              
              {/* Floating benefit cards */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-primary rounded-full flex items-center justify-center">
                    <Leaf className="text-white h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">100% Ren Energi</p>
                    <p className="text-sm text-gray-600">Minska CO2 med 90%</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-primary rounded-full flex items-center justify-center">
                    <Coins className="text-white h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Spara 25,000kr/år</p>
                    <p className="text-sm text-gray-600">Genomsnittlig besparring</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
