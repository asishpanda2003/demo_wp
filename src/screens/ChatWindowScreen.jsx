import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, Send, Sparkles, ThumbsUp } from 'lucide-react';
import { chatMessages } from '../data/dummyData';
import AiButton from '../components/AiButton';
import AiBox from '../components/AiBox';

export default function ChatWindowScreen({ chat, onBack }) {
    const [messages, setMessages] = useState(chatMessages[chat.id] || []);
    const [summary, setSummary] = useState('');
    const [suggestion, setSuggestion] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, summary, suggestion]);

    const handleSummarize = () => {
        setSummary('This thread discusses the Q3 feature launch, confirming it is on track. Frontend is 90% complete, and backend APIs are deployed. No blockers reported. A sync-up is scheduled for tomorrow at 10 AM.');
        setSuggestion('');
    };

    const handleSuggestion = () => {
        setSuggestion('Sounds good, looking forward to it!');
        setSummary('');
    };

    return (
        <div className="flex flex-col h-full">
            <header className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center space-x-4 bg-gray-50 dark:bg-gray-800 shadow-sm">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                    <ChevronLeft size={24} />
                </button>
                <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                    {chat.name.charAt(0)}
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{chat.name}</h2>
            </header>
            <main className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-end gap-2 ${msg.sender === 'You' ? 'justify-end' : ''}`}>
                        {msg.sender !== 'You' && <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center font-semibold">{msg.sender.charAt(0)}</div>}
                        <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${msg.sender === 'You' ? 'bg-indigo-500 text-white rounded-br-none' : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-none'}`}>
                            <p className="text-sm">{msg.text}</p>
                            <p className="text-xs mt-1 opacity-70 text-right">{msg.time}</p>
                        </div>
                    </div>
                ))}
                {summary && <AiBox title="Thread Summary" content={summary} icon={<Sparkles className="text-yellow-400" />} onClose={() => setSummary('')} />}
                {suggestion && <AiBox title="Smart Reply Suggestion" content={suggestion} icon={<ThumbsUp className="text-green-400" />} onClose={() => setSuggestion('')} />}
                <div ref={messagesEndRef} />
            </main>
            <footer className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                <div className="flex items-center space-x-2 mb-3">
                    <AiButton icon={<Sparkles size={16} />} text="Summarize Thread" onClick={handleSummarize} />
                    <AiButton icon={<ThumbsUp size={16} />} text="Smart Reply" onClick={handleSuggestion} />
                </div>
                <div className="flex items-center space-x-2">
                    <input type="text" placeholder="Type a message..." className="flex-1 p-3 bg-gray-100 dark:bg-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" />
                    <button className="bg-indigo-500 text-white p-3 rounded-full hover:bg-indigo-600 transition-colors shadow-md">
                        <Send size={20} />
                    </button>
                </div>
            </footer>
        </div>
    );
}
