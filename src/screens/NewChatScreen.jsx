import React, { useState } from 'react';
import { ChevronLeft, MessageSquare, Wind } from 'lucide-react';
import AiButton from '../components/AiButton';
import AiBox from '../components/AiBox';

export default function NewChatScreen({ onBack }) {
    const [icebreaker, setIcebreaker] = useState('');

    const generateIcebreaker = () => {
        setIcebreaker('Hey there! I saw we\'re both on the new project team and wanted to connect. Looking forward to working with you!');
    };

  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center space-x-4 bg-gray-50 dark:bg-gray-800 shadow-sm">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">New Chat</h2>
      </header>
      <main className="flex-1 p-6 space-y-6">
        <div>
          <label htmlFor="participant" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Participant's Name or Email
          </label>
          <input
            type="text"
            id="participant"
            className="w-full p-3 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g., Alice Johnson"
          />
        </div>
        
        <div className="text-center">
            <AiButton icon={<Wind size={16} />} text="Generate Icebreaker" onClick={generateIcebreaker} />
        </div>

        {icebreaker && (
             <AiBox title="Generated Icebreaker" content={icebreaker} icon={<Wind className="text-cyan-400" />} onClose={() => setIcebreaker('')} />
        )}
      </main>
      <footer className="p-4 mt-auto">
        <button className="w-full bg-indigo-500 text-white p-3 rounded-lg font-semibold hover:bg-indigo-600 transition-colors shadow-md flex items-center justify-center gap-2">
            <MessageSquare size={20}/>
            Start Chat
        </button>
      </footer>
    </div>
  );
}