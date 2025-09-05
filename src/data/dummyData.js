export const conversations = [
  { id: 1, name: 'Project Alpha Team', lastMessage: 'Great, let\'s sync up tomorrow at 10 AM.', time: '10:42 AM', unread: 2 },
  { id: 2, name: 'Marketing & Design', lastMessage: 'The new mockups look fantastic!', time: '9:30 AM', unread: 0 },
  { id: 3, name: 'Engineering Sprint Planning', lastMessage: 'I\'ve pushed the latest build to staging.', time: 'Yesterday', unread: 0 },
  { id: 4, name: 'Alice Johnson', lastMessage: 'Can you review the Q3 report?', time: 'Yesterday', unread: 1 },
  { id: 5, name: 'Bob Williams', lastMessage: 'Thanks for your help with the bug.', time: '2 days ago', unread: 0 },
];

export const chatMessages = {
  1: [
    { sender: 'You', text: 'Hey team, what\'s the status on the Q3 feature launch?', time: '10:30 AM' },
    { sender: 'Diana', text: 'We\'re on track. Frontend is 90% complete.', time: '10:31 AM' },
    { sender: 'Carlos', text: 'Backend APIs are deployed and tested. Just waiting for final integration.', time: '10:32 AM' },
    { sender: 'You', text: 'Excellent news. Any blockers?', time: '10:35 AM' },
    { sender: 'Diana', text: 'None so far. The new library is working perfectly.', time: '10:38 AM' },
    { sender: 'You', text: 'Great, let\'s sync up tomorrow at 10 AM.', time: '10:40 AM' },
  ],
  4: [
    { sender: 'Alice Johnson', text: 'Hi, just following up on the Q3 report. Have you had a chance to look at it?', time: 'Yesterday' },
    { sender: 'You', text: 'Hey Alice, apologies for the delay. I\'ll get to it first thing in the morning.', time: 'Yesterday' },
     { sender: 'Alice Johnson', text: 'Can you review the Q3 report?', time: 'Yesterday' },
  ]
};
