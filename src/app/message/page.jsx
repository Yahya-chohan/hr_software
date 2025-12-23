'use client';
import { useState, useEffect } from 'react';

export default function Messages() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  // Client-side localStorage access
  useEffect(() => {
    // Get current user from localStorage
    const user = JSON.parse(localStorage.getItem('currentUser'));
    setCurrentUser(user);

    // Get existing messages
    const msgs = JSON.parse(localStorage.getItem('messages') || '[]');
    setMessages(msgs);
  }, []);

  function sendMessage() {
    if (!currentUser) return; // safety check

    const msgs = JSON.parse(localStorage.getItem('messages') || '[]');
    msgs.push({
      from: currentUser.email,
      content: message,
      date: new Date().toLocaleString()
    });
    localStorage.setItem('messages', JSON.stringify(msgs));
    setMessages(msgs);
    setMessage('');
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Messages</h1>
      <textarea
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Type your message"
        className="w-96 h-24 p-2 border rounded"
      />
      <button
        onClick={sendMessage}
        className="bg-blue-500 text-white p-2 rounded mt-2"
      >
        Send
      </button>

      <div className="mt-4">
        {messages.map((m, i) => (
          <div key={i} className="border-b py-2">
            <b>{m.from}</b>: {m.content} <i>({m.date})</i>
          </div>
        ))}
      </div>
    </div>
  );
}
