import { Mic, Lock } from "lucide-react";

export default function AIVoiceWidget() {
  const wrapperStyle: React.CSSProperties = {
    maxWidth: '800px',
    margin: '20px auto',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    borderRadius: '15px',
    overflow: 'hidden'
  };

  const iframeStyle: React.CSSProperties = {
    width: '100%',
    height: '700px',
    border: 'none',
    display: 'block'
  };

  // Responsive height adjustments via CSS
  const responsiveCSS = `
    @media (max-width: 480px) {
      .chat-agent-iframe {
        height: 600px !important;
      }
      .chat-agent-wrapper {
        margin: 10px !important;
        max-width: calc(100% - 20px) !important;
      }
    }
    
    @media (min-width: 768px) {
      .chat-agent-iframe {
        height: 800px !important;
      }
    }
    
    @media (min-width: 1200px) {
      .chat-agent-iframe {
        height: 900px !important;
      }
    }
  `;

  return (
    <>
      <style>{responsiveCSS}</style>
      <div className="chat-agent-wrapper" style={wrapperStyle}>
        <div className="text-center mb-6 p-4 bg-white">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-primary rounded-full mb-4">
            <Mic className="text-white h-6 w-6" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">AI Solenergi-expert</h3>
          <p className="text-gray-600">Prata med vår AI-assistent för personlig rådgivning om solpaneler</p>
          <div className="mt-2 text-sm text-gray-500 flex items-center justify-center">
            <Lock className="mr-1 h-3 w-3" />
            Säkert och konfidentiellt
          </div>
        </div>
        
        <iframe 
          src="https://solpanel.netlify.app/"    
          allow="microphone; camera; autoplay"
          sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-popups"
          className="chat-agent-iframe"
          style={iframeStyle}
          title="AI Chat Assistant"
          data-testid="ai-voice-iframe"
        />
      </div>
    </>
  );
}
