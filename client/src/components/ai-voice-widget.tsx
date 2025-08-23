import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mic, Lock } from "lucide-react";

export default function AIVoiceWidget() {
  const [isActive, setIsActive] = useState(false);

  const startVoiceAgent = () => {
    setIsActive(true);
    // TODO: Implement actual AI Voice Agent integration
    alert('AI Voice Agent skulle startas här - implementera widget integration');
    // Reset after simulation
    setTimeout(() => setIsActive(false), 3000);
  };

  return (
    <Card className="bg-white shadow-xl border-2 border-green-primary/20">
      <CardContent className="p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-primary rounded-full mb-4">
            <Mic className="text-white h-6 w-6" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">AI Solenergi-expert</h3>
          <p className="text-gray-600">Prata med vår AI-assistent för personlig rådgivning om solpaneler</p>
        </div>
        
        <div className="ai-voice-widget">
          {/* Audio visualization */}
          <div className="flex items-center justify-center space-x-1 mb-6">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={`w-2 rounded-full bg-green-primary transition-all duration-300 ${
                  isActive ? 'animate-pulse' : ''
                }`}
                style={{
                  height: isActive ? `${Math.random() * 40 + 20}px` : '8px',
                  animationDelay: `${i * 75}ms`,
                }}
              />
            ))}
          </div>
          
          <Button
            onClick={startVoiceAgent}
            className="w-full bg-green-primary hover:bg-green-accent text-white font-semibold py-4 px-8 shadow-lg hover:shadow-xl transition-all duration-300"
            disabled={isActive}
            data-testid="button-start-voice-agent"
          >
            <Mic className="mr-2 h-4 w-4" />
            {isActive ? 'Lyssnar...' : 'Starta Röstsamtal'}
          </Button>
          
          <div className="mt-4 text-sm text-gray-500 text-center flex items-center justify-center">
            <Lock className="mr-1 h-3 w-3" />
            Säkert och konfidentiellt
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
