import React from 'react';

const AiButton = ({ icon, text, onClick }) => (
    <button onClick={onClick} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-gray-700 rounded-full hover:bg-indigo-200 dark:hover:bg-gray-600 transition-colors">
        {icon}
        <span>{text}</span>
    </button>
);

export default AiButton;