import { useState, useRef, useEffect } from 'react';
import { botResponses, fallbackReply, generateDietPlan } from '../../utils/chatbotData';

export default function ChatBot({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    { text: "Hello! I am your FitBot. You can ask me about workouts, diet (breakfast, lunch, dinner), or type 'custom diet plan' to get a personalized meal plan.", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatMode, setChatMode] = useState('normal'); // 'normal' or 'awaiting_routine'
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => { scrollToBottom(); }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { text: userMessage, isBot: false }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let botReply = "";
      const lowerInput = userMessage.toLowerCase();

      // 1. Check if we are waiting for the routine
      if (chatMode === 'awaiting_routine') {
        botReply = generateDietPlan(userMessage);
        setChatMode('normal'); // Reset back to normal mode
      } 
      // 2. Check if user wants a custom diet plan
      else if (lowerInput.includes('custom diet') || lowerInput.includes('diet plan') || lowerInput.includes('personalized diet')) {
        botReply = "Great! Please share your daily workout routine (e.g., 'I do weight training 4 days a week' or 'I do cardio and run 5km daily'). I will create a custom diet plan based on your routine.";
        setChatMode('awaiting_routine'); // Set mode to wait for their routine
      } 
      // 3. Standard keyword matching
      else {
        botReply = fallbackReply;
        for (const item of botResponses) {
          if (item.keywords.some(keyword => lowerInput.includes(keyword))) {
            botReply = item.reply;
            break;
          }
        }
      }

      setMessages((prev) => [...prev, { text: botReply, isBot: true }]);
      setIsTyping(false);
    }, 800); // Slightly longer delay for realistic "thinking"
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Mobile Backdrop */}
      <div className="fixed inset-0 bg-black/20 dark:bg-black/50 md:hidden z-40" onClick={onClose}></div>

      {/* Dropdown Chat Window */}
      <div className="absolute right-0 top-[50px] w-[360px] max-w-[calc(100vw-2rem)] bg-white dark:bg-[#111827] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden z-50 animate-dropdown">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-500 p-4 flex items-center justify-between text-white shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-lg">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M4.804 21.644A6.707 6.707 0 006 21.75a6.721 6.721 0 003.583-1.029c.774.182 1.584.279 2.417.279 5.322 0 9.75-3.97 9.75-9 0-5.03-4.428-9-9.75-9s-9.75 3.97-9.75 9c0 2.409 1.025 4.587 2.674 6.192.232.226.277.428.254.543a3.73 3.73 0 01-.814 1.686.75.75 0 00.44 1.223zM8.25 10.875a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM10.875 12a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zm4.875-1.125a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-sm">AskMe Assistant</h3>
              <p className="text-[10px] text-red-100 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Online
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto max-h-[400px] min-h-[300px] bg-slate-50 dark:bg-[#0B1120] space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex animate-message ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
              <div className={`max-w-[85%] p-3.5 text-[14.5px] leading-relaxed shadow-sm whitespace-pre-line ${
                msg.isBot 
                  ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl rounded-tl-sm border border-slate-100 dark:border-slate-700' 
                  : 'bg-red-600 text-white rounded-2xl rounded-tr-sm font-medium'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start animate-message">
              <div className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl rounded-tl-sm shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} className="p-3 bg-white dark:bg-[#111827] border-t border-slate-200 dark:border-slate-800">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={chatMode === 'awaiting_routine' ? "Type your workout routine..." : "Ask about diet, weight loss..."}
              className="w-full pl-4 pr-12 py-3 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-red-500 text-slate-900 dark:text-white transition-all"
            />
            <button 
              type="submit" 
              disabled={!input.trim() || isTyping}
              className="absolute right-2 p-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors disabled:opacity-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M3.478 2.404a.75.75 0 00-.926.941l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.404z" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </>
  );
}