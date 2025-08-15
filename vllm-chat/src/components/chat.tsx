'use client';

import { useChat } from 'ai/react';

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit } = useChat();

  return (
    <div className="flex flex-col w-full max-w-2xl py-24 mx-auto stretch">
      <h1 className="text-3xl font-bold text-center mb-8">vLLM Chat</h1>
      <div className="flex-grow overflow-y-auto">
        {messages.map(m => (
          <div
            key={m.id}
            className={`whitespace-pre-wrap p-4 my-2 rounded-lg ${
              m.role === 'user' ? 'bg-blue-100 self-end' : 'bg-gray-100 self-start'
            }`}
          >
            <strong className="font-semibold">
              {m.role === 'user' ? 'You: ' : 'AI: '}
            </strong>
            {m.content}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-8">
        <input
          className="fixed bottom-0 w-full max-w-2xl p-4 mb-8 border border-gray-300 rounded-full shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={input}
          placeholder="Ask me anything..."
          onChange={handleInputChange}
        />
      </form>
    </div>
  );
}
