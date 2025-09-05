import React, { useState } from 'react';
import ChatListScreen from './screens/ChatListScreen';
import ChatWindowScreen from './screens/ChatWindowScreen';
import NewChatScreen from './screens/NewChatScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('chatList');
  const [activeChat, setActiveChat] = useState(null);

  const navigateTo = (screen, chat = null) => {
    setCurrentScreen(screen);
    setActiveChat(chat);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'chatWindow':
        return <ChatWindowScreen chat={activeChat} onBack={() => navigateTo('chatList')} />;
      case 'newChat':
        return <NewChatScreen onBack={() => navigateTo('chatList')} />;
      case 'chatList':
      default:
        return <ChatListScreen onSelectChat={(chat) => navigateTo('chatWindow', chat)} onNewChat={() => navigateTo('newChat')} />;
    }
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900 font-sans text-gray-800 dark:text-gray-200 h-screen flex items-center justify-center">
      <div className="w-full max-w-md h-full sm:h-[90vh] sm:max-h-[800px] bg-white dark:bg-gray-800 shadow-2xl rounded-lg flex flex-col overflow-hidden">
        {renderScreen()}
      </div>
    </div>
  );
}