import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';

  if (isSystem) return null; // Don't show system prompts

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-6`}>
      <div
        className={`relative max-w-[85%] md:max-w-[70%] p-4 rounded-xl border ${
          isUser
            ? 'bg-cyber-800/80 border-cyber-secondary/50 text-white rounded-br-none'
            : 'bg-cyber-900/90 border-cyber-primary/50 text-cyber-primary rounded-bl-none shadow-[0_0_10px_rgba(6,182,212,0.1)]'
        }`}
      >
        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/10">
            <span className={`text-xs font-mono uppercase font-bold ${isUser ? 'text-cyber-secondary' : 'text-cyber-primary'}`}>
                {isUser ? 'OPERATOR' : 'BLUEGUARD 10X'}
            </span>
            <span className="text-[10px] text-slate-500">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
        </div>
        
        <div className="prose prose-invert prose-sm max-w-none font-sans leading-relaxed">
          {message.isTyping ? (
            <div className="flex space-x-1 h-6 items-center">
              <div className="w-2 h-2 bg-cyber-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-cyber-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-cyber-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          ) : (
            <ReactMarkdown
                components={{
                    code({node, className, children, ...props}) {
                        const match = /language-(\w+)/.exec(className || '')
                        return match ? (
                           <div className="rounded-md bg-black/50 p-2 my-2 border border-slate-700 overflow-x-auto">
                                <code className={className} {...props}>
                                    {children}
                                </code>
                           </div>
                        ) : (
                            <code className="bg-white/10 px-1 py-0.5 rounded text-cyber-warning" {...props}>
                                {children}
                            </code>
                        )
                    }
                }}
            >
                {message.text}
            </ReactMarkdown>
          )}
        </div>

        {/* Decorative corner accent */}
        <div className={`absolute bottom-0 ${isUser ? 'right-0 border-r-2 border-b-2 border-cyber-secondary' : 'left-0 border-l-2 border-b-2 border-cyber-primary'} w-3 h-3 opacity-50`}></div>
      </div>
    </div>
  );
};

export default MessageBubble;
