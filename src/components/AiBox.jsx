import React from 'react';

const AiBox = ({ title, content, icon, onClose }) => (
    <div className="bg-indigo-50 dark:bg-gray-700 border-l-4 border-indigo-400 p-4 rounded-r-lg my-4 relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 dark:hover:text-white">&times;</button>
        <div className="flex items-start">
            <div className="flex-shrink-0 mr-3">{icon}</div>
            <div>
                <h4 className="font-bold text-sm text-indigo-800 dark:text-indigo-300 mb-1">{title}</h4>
                <p className="text-sm text-indigo-700 dark:text-gray-300">{content}</p>
            </div>
        </div>
    </div>
);

export default AiBox;
