import React, { useState, useRef, useEffect } from 'react';
import { Message, StudentProfile } from '../types';
import { geminiService } from '../services/geminiService';
import MessageBubble from './MessageBubble';

interface ChatInterfaceProps {
  profile: StudentProfile;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ profile }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial Greeting
  useEffect(() => {
    const initChat = async () => {
      setIsProcessing(true);
      // Initialize Gemini Chat Session with profile context
      geminiService.initializeChat(profile);
      
      // Simulate "thinking" for the first greeting which is triggered by System Prompt
      // But Gemini doesn't auto-greet in API unless prompted.
      // So we send a hidden system primer or just ask it to introduce itself via client logic.
      // However, the `systemInstruction` instructs it to welcome.
      // We need to trigger the first generation.
      
      try {
        // We prompt the AI to start the conversation based on the instruction
        const greeting = await geminiService.sendMessage("System: Student initialized. Start session.");
        setMessages([
          {
            id: 'init-1',
            role: 'model',
            text: greeting,
            timestamp: new Date(),
          },
        ]);
      } catch (err) {
        console.error(err);
      } finally {
        setIsProcessing(false);
      }
    };

    initChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || isProcessing) return;

    const userMsgText = inputText;
    setInputText('');

    const newUserMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: userMsgText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setIsProcessing(true);

    try {
      const responseText = await geminiService.sendMessage(userMsgText);
      const newAiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, newAiMsg]);
    } catch (error) {
      console.error("Chat Error", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-cyber-900/50 relative">
      {/* Header Info Bar */}
      <div className="h-14 border-b border-cyber-700 bg-cyber-900/80 backdrop-blur flex items-center justify-between px-6 z-10 sticky top-0">
        <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="font-mono text-sm text-cyber-primary font-bold">LIVE SESSION // {profile.name.toUpperCase()}</span>
        </div>
        <div className="flex gap-4 text-xs font-mono text-slate-500">
            <span>GOAL: {profile.careerGoal.toUpperCase()}</span>
            <span>LEVEL: {profile.skillLevel.toUpperCase()}</span>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        
        {isProcessing && (
           <MessageBubble 
             message={{
                id: 'typing',
                role: 'model',
                text: '...',
                timestamp: new Date(),
                isTyping: true
             }} 
           />
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-cyber-900/90 border-t border-cyber-700 backdrop-blur-md">
        <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto flex gap-4">
          <input
            type="text"
            className="flex-1 bg-cyber-800 border border-cyber-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary transition-all font-sans"
            placeholder="Type your message... (Hinglish/English supported)"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isProcessing}
          />
          <button
            type="submit"
            disabled={isProcessing || !inputText.trim()}
            className="px-6 py-3 bg-cyber-primary text-cyber-900 font-bold rounded-lg hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            SEND_
          </button>
        </form>
        <div className="text-center mt-2">
            <span className="text-[10px] text-slate-600 font-mono">ENCRYPTED CHANNEL // BLUE TEAM PROTOCOL V10.X</span>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
