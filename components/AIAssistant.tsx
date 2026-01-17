import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { getGeminiRecommendation } from '../services/geminiService';

interface AIAssistantProps {
  onRecommendation: (vIds: string[], tIds: string[]) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ onRecommendation }) => {
  const [isOpen, setIsOpen] = useState(true); // Open immediately as it's triggered externally
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Greetings. I am your personal travel concierge. Whether you need a luxury vehicle for the city or a guided tour package to Mustang, how may I assist you today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      window.requestAnimationFrame(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await getGeminiRecommendation(userMsg.text);
      
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: result.answer,
        recommendedVehicleIds: result.recommendedVehicleIds,
        recommendedTourIds: result.recommendedTourIds
      };

      setMessages(prev => [...prev, aiMsg]);
      
      if ((result.recommendedVehicleIds && result.recommendedVehicleIds.length > 0) || 
          (result.recommendedTourIds && result.recommendedTourIds.length > 0)) {
        onRecommendation(result.recommendedVehicleIds || [], result.recommendedTourIds || []);
      }

    } catch (error) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "I apologize, but I am currently unable to access our travel details. Please try again momentarily.",
        isError: true
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button Re-styled to match App.tsx when closed */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 z-50 p-4 shadow-2xl bg-stone-900 text-amber-500 hover:bg-black transition-all duration-300 border border-white/10"
        >
          <Sparkles className="h-6 w-6" />
        </button>
      )}

      <div 
        className={`fixed bottom-8 right-8 z-50 w-full max-w-sm bg-white shadow-2xl flex flex-col transition-all duration-500 origin-bottom-right overflow-hidden border border-stone-200 ${
          isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
        }`}
        style={{ height: '600px', maxHeight: '80vh' }}
      >
        <div className="bg-stone-900 p-5 flex justify-between items-center border-b border-stone-800">
          <div className="flex items-center text-white">
            <Bot className="h-5 w-5 mr-3 text-amber-500" />
            <span className="font-serif text-lg tracking-wide">ATVS Travel Concierge</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-stone-400 hover:text-white transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-stone-50">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-4 text-sm font-light leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-stone-900 text-white' : 'bg-white text-stone-800 border border-stone-100'}`}>
                {msg.text}
                {((msg.recommendedVehicleIds && msg.recommendedVehicleIds.length > 0) || 
                  (msg.recommendedTourIds && msg.recommendedTourIds.length > 0)) && (
                  <div className="mt-4 pt-3 border-t border-stone-200">
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-2">My Top Choices:</p>
                    <div className="flex flex-wrap gap-2">
                      {msg.recommendedVehicleIds?.map(id => (
                        <span key={id} className="text-[9px] bg-stone-100 text-stone-800 px-2 py-0.5 border border-stone-200 uppercase font-bold">
                          Vehicle: {id}
                        </span>
                      ))}
                      {msg.recommendedTourIds?.map(id => (
                        <span key={id} className="text-[9px] bg-amber-50 text-amber-800 px-2 py-0.5 border border-amber-100 uppercase font-bold">
                          Package: {id}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white p-4 shadow-sm border border-stone-100">
                <Loader2 className="h-5 w-5 animate-spin text-amber-600" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-white border-t border-stone-100">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Where in Nepal are you headed?"
              className="w-full pl-4 pr-12 py-3 bg-stone-50 border-b border-stone-200 focus:outline-none focus:border-stone-900 text-sm font-light transition-colors"
              disabled={isLoading}
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="absolute right-2 p-2 text-stone-900 hover:text-amber-600 disabled:opacity-30 transition-colors"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AIAssistant;