import { useState } from 'react';
import { FaMagic, FaPaperPlane } from 'react-icons/fa';

const ChannelBar = ({ addMessage,  messages }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSmartWrite = async () => {
    if (!input) return;
    setIsLoading(true);

    try {
      const messagesForAI = messages.map(msg => `${msg.name}: ${msg.text}`).join('\n');
      const response = await fetch('http://localhost:3000/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: `
            Role: You are a text editor tool. NOT an assistant.
            Task: Rewrite the following text to be professional and concise.
            Strict Rule: Output ONLY the rewritten text. No "Here is your text" or explanations.
            Previous Messages: ${messagesForAI}
            Text: "${input}"
          ` 
        })
      });

      const data = await response.json();
      setInput(data.result);
    } catch (error) {
      console.error("AI Error:", error);
    }
    
    setIsLoading(false);
  };

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      addMessage(input);
      setInput('');
    }
  }

  return (
    <div className='fixed bottom-0 left-16 w-[calc(100%-4rem)] 
                    flex items-center h-16 
                    bg-gray-700 px-4 shadow-lg'>
      
      <input 
        type="text" 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type a message..." 
        className="w-full bg-gray-600 text-gray-200 
                   rounded-lg px-4 py-2 outline-none
                   focus:ring-2 focus:ring-green-500"
        onKeyDown={handleKeyDown}
      />

      <button onClick={handleSmartWrite} 
              className={`ml-2 p-2 rounded-full transition-colors
              ${isLoading ? 'bg-yellow-500 animate-pulse' : 'bg-purple-500 hover:bg-purple-600'} text-white`}>
        <FaMagic />
      </button>

    </div>
  );
};

export default ChannelBar;