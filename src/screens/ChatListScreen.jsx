import React from 'react';
import { Plus } from 'lucide-react';
import { conversations } from '../data/dummyData';

export default function ChatListScreen({ onSelectChat, onNewChat }) {
  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-800 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Chats</h1>
        <button onClick={onNewChat} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <Plus size={24} />
        </button>
      </header>
      <main className="flex-1 overflow-y-auto">
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {conversations.map(chat => (
            <li key={chat.id} onClick={() => onSelectChat(chat)} className="p-4 flex items-center space-x-4 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors">
              <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {chat.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h2 className="font-semibold text-gray-900 dark:text-white">{chat.name}</h2>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{chat.time}</span>
                </div>
                <div className="flex justify-between items-start mt-1">
                    <p className="text-sm text-gray-600 dark:text-gray-300 truncate pr-4">{chat.lastMessage}</p>
                    {chat.unread > 0 && (
                    <span className="bg-indigo-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                        {chat.unread}
                    </span>
                    )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
