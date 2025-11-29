'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Minimize2, RefreshCw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'agent';
  timestamp: Date;
}

interface ConversationContext {
  userId?: string;
  userName?: string;
  registrationStatus?: 'registered' | 'unregistered' | 'unknown';
  conversationHistory: Array<{
    role: 'user' | 'agent';
    message: string;
    timestamp: string;
  }>;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Halo! Selamat datang di **TicketSupport**. Ada yang bisa saya bantu hari ini? 😊',
      sender: 'agent',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [context, setContext] = useState<ConversationContext>({
    conversationHistory: []
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleRefresh = () => {
    // Reset messages to initial state
    setMessages([
      {
        id: 1,
        text: 'Halo! Selamat datang di **TicketSupport**. Ada yang bisa saya bantu hari ini? 😊',
        sender: 'agent',
        timestamp: new Date()
      }
    ]);
    
    // Clear input
    setInputValue('');
    
    // Complete context reset - fresh conversation started
    // Clear ALL context including conversationHistory
    setContext({
      userId: undefined,
      userName: undefined,
      registrationStatus: undefined,
      conversationHistory: [] // Empty array = new conversation
    });
    
    console.log('🔄 Chat reset - New conversation started (context cleared)');
  };

  const handleSendMessage = async () => {
    if (inputValue.trim() === '' || isLoading) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const messageText = inputValue;
    setInputValue('');
    setIsLoading(true);

    // Update conversation history
    const updatedHistory = [
      ...context.conversationHistory,
      {
        role: 'user' as const,
        message: messageText,
        timestamp: new Date().toISOString()
      }
    ];

    try {
      // Always send context with conversation history
      // Empty conversationHistory = new conversation (no summary needed)
      // Non-empty conversationHistory = continuing conversation (summary will be generated)
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: messageText,
          context: {
            userId: context.userId,
            userName: context.userName,
            registrationStatus: context.registrationStatus,
            conversationHistory: updatedHistory.slice(-15) // Send last 15 messages for better context
          }
        }),
      });

      const data = await response.json();

      if (data.success && data.response) {
        const agentResponse: Message = {
          id: messages.length + 2,
          text: data.response,
          sender: 'agent',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, agentResponse]);

        // Update conversation history with agent response
        const newHistory = [
          ...updatedHistory,
          {
            role: 'agent' as const,
            message: data.response,
            timestamp: new Date().toISOString()
          }
        ];

        // Update context with new data from API response
        setContext(prev => ({
          ...prev,
          conversationHistory: newHistory,
          userId: data.userId || prev.userId,
          userName: data.userName || prev.userName,
          registrationStatus: data.registrationStatus || prev.registrationStatus
        }));
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch (error) {
      console.error('Error calling agent:', error);
      const errorMessage: Message = {
        id: messages.length + 2,
        text: 'Maaf, terjadi kesalahan. Silakan coba lagi. 🙏',
        sender: 'agent',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl hover:bg-blue-700 transition-all duration-300 hover:scale-110 flex items-center justify-center z-50"
        >
          <MessageCircle className="w-8 h-8" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold">
            1
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed bottom-6 right-6 w-96 bg-white rounded-2xl shadow-2xl z-50 flex flex-col transition-all duration-300 ${isMinimized ? 'h-16' : 'h-[600px]'}`}>
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-700 to-blue-800 text-white p-4 rounded-t-2xl flex items-center justify-between shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white bg-opacity-30 rounded-full flex items-center justify-center backdrop-blur-sm">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white">Chat Support</h3>
                <p className="text-xs text-blue-50 font-medium">Biasanya kami balas dalam hitungan menit</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleRefresh}
                className="hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition"
                title="Mulai Sesi Baru"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition"
                title="Minimize"
              >
                <Minimize2 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition"
                title="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-gray-100">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl ${
                        message.sender === 'user'
                          ? 'bg-blue-700 text-white rounded-br-none shadow-md'
                          : 'bg-white text-gray-900 rounded-bl-none shadow-md border border-gray-200'
                      }`}
                    >
                      {message.sender === 'agent' ? (
                        <div className="text-sm prose prose-sm max-w-none prose-p:my-1 prose-headings:my-2 prose-ul:my-1 prose-li:my-0">
                          <ReactMarkdown 
                            remarkPlugins={[remarkGfm]}
                            components={{
                              // Customize markdown rendering for better contrast
                              p: ({children}) => <p className="text-gray-900 leading-relaxed mb-2 last:mb-0 font-medium">{children}</p>,
                              strong: ({children}) => <strong className="font-extrabold text-gray-950">{children}</strong>,
                              em: ({children}) => <em className="italic text-gray-800">{children}</em>,
                              ul: ({children}) => <ul className="list-disc list-inside space-y-1 my-2 text-gray-900">{children}</ul>,
                              ol: ({children}) => <ol className="list-decimal list-inside space-y-1 my-2 text-gray-900">{children}</ol>,
                              li: ({children}) => <li className="text-gray-900 font-medium">{children}</li>,
                              code: ({children}) => <code className="bg-blue-100 px-2 py-0.5 rounded text-xs font-mono text-blue-800 font-semibold border border-blue-200">{children}</code>,
                              blockquote: ({children}) => <blockquote className="border-l-4 border-blue-600 pl-3 italic text-gray-800 my-2 bg-blue-50 py-1">{children}</blockquote>,
                              h1: ({children}) => <h1 className="text-lg font-extrabold text-gray-950 mb-2">{children}</h1>,
                              h2: ({children}) => <h2 className="text-base font-extrabold text-gray-950 mb-2">{children}</h2>,
                              h3: ({children}) => <h3 className="text-sm font-bold text-gray-950 mb-1">{children}</h3>,
                              a: ({children, href}) => <a href={href} className="text-blue-700 hover:text-blue-900 underline font-semibold" target="_blank" rel="noopener noreferrer">{children}</a>,
                            }}
                          >
                            {message.text}
                          </ReactMarkdown>
                        </div>
                      ) : (
                        <p className="text-sm whitespace-pre-wrap font-medium">{message.text}</p>
                      )}
                      <p className={`text-xs mt-2 font-semibold ${message.sender === 'user' ? 'text-blue-200' : 'text-gray-500'}`}>
                        {message.timestamp.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
                
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white text-gray-900 p-4 rounded-2xl rounded-bl-none shadow-md border border-gray-200">
                      <div className="flex space-x-2">
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce"></div>
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t-2 border-gray-300 bg-white rounded-b-2xl shadow-inner">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ketik pesan Anda..."
                    disabled={isLoading}
                    className="flex-1 px-4 py-3 border-2 border-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 disabled:bg-gray-200 disabled:cursor-not-allowed text-gray-900 font-medium placeholder:text-gray-500"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="bg-blue-700 text-white p-3 rounded-xl hover:bg-blue-800 transition shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed"
                    disabled={inputValue.trim() === '' || isLoading}
                    title="Kirim"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-xs text-gray-600 mt-2 text-center font-medium">
                  Tekan Enter untuk mengirim
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
