import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.continuous = true; // ✅ Keep mic on
recognition.interimResults = false;
recognition.lang = 'en-US';

export default function VoiceAssistant() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Triggered when speech is detected
    recognition.onresult = (event) => {
      const command = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
      setTranscript(command);
      handleVoiceCommand(command);
    };

    // Restart recognition if it stops unexpectedly
    recognition.onend = () => {
      if (listening) recognition.start(); // 🔁 Auto-restart
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
    };
  }, [listening]);

  const handleVoiceCommand = (command) => {
    if (command.includes("home")) navigate("/");
    else if (command.includes("cart")) navigate("/cart");
    else if (command.includes("orders")) navigate("/orders");
    else if (command.includes("checkout")) navigate("/checkout");
    else if (command.includes("search") || command.includes("menu")) navigate("/restaurants");
    else if (command.includes("login")) navigate("/login");
    else if (command.includes("signup")) navigate("/signup");
    else if (command.includes("place order")) navigate("/placeorder");
    else if (command.includes("stop listening") || command.includes("turn off mic")) stopListening();
    else console.log("Command not recognized:", command);
  };

  const startListening = () => {
    recognition.start();
    setListening(true);
  };

  const stopListening = () => {
    recognition.stop();
    setListening(false);
  };

  return (
    <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 1000 }}>
      <button onClick={startListening} disabled={listening} style={{ background: 'green', color: '#fff', padding: '10px', borderRadius: '10px' }}>
        🎤 Start Mic
      </button>
      <button onClick={stopListening} disabled={!listening} style={{ background: 'red', color: '#fff', padding: '10px', borderRadius: '10px', marginLeft: '10px' }}>
        🛑 Stop Mic
      </button>
      {transcript && (
        <div style={{ marginTop: '10px', color: '#fff', background: '#333', padding: '10px', borderRadius: '8px' }}>
          <strong>Heard:</strong> {transcript}
        </div>
      )}
    </div>
  );
}
