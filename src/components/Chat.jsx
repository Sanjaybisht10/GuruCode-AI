import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Send, 
  ArrowLeft, 
  MoreVertical, 
  RefreshCw, 
  Trash2, 
  Copy,
  AlertCircle,
  Sparkles 
} from 'lucide-react';
import { useChat } from '../hooks/useChat.js';

const Chat = () => {
  const { targetUserId } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const {
    messages,
    isLoading,
    isTyping,
    error,
    persona,
    sendMessage,
    clearChat,
    retryLastMessage,
    hasMessages
  } = useChat(targetUserId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
    }
  }, [message]);

  const handleSendMessage = async () => {
    if (message.trim() && !isLoading) {
      await sendMessage(message);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const copyMessage = async (content) => {
    try {
      await navigator.clipboard.writeText(content);
    } catch (err) {
      console.error('Failed to copy message:', err);
    }
  };

  const handleBackClick = () => {
    navigate('/');
  };

  // ✅ Helper: Render avatar (image or emoji)
  const renderAvatar = (avatar, gradient, size = "w-12 h-12") => {
    const isImage = typeof avatar === "string" && avatar.startsWith("http");
    return (
      <div className={`bg-gradient-to-br ${gradient} ${size} rounded-2xl flex items-center justify-center shadow-lg overflow-hidden`}>
        {isImage ? (
          <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
        ) : (
          <span className="text-xl">{avatar}</span>
        )}
      </div>
    );
  };

  if (!persona) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading persona...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm">
        <div className="flex items-center space-x-3">
          <button onClick={handleBackClick} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          {/* ✅ Avatar Rendered */}
          {renderAvatar(persona.avatar, persona.gradient)}
          <div>
            <h2 className="font-bold text-gray-900 text-lg">{persona.name}</h2>
            <p className="text-sm text-green-600 flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse"></div>
              Online
            </p>
          </div>
        </div>
        <div className="relative">
          <button onClick={() => setShowOptions(!showOptions)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <MoreVertical size={18} className="text-gray-600" />
          </button>
          {showOptions && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-10">
              <button onClick={() => { retryLastMessage(); setShowOptions(false); }} className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-50 w-full text-left" disabled={!hasMessages}>
                <RefreshCw size={16} className="mr-2" /> Retry Last Message
              </button>
              <button onClick={() => { clearChat(); setShowOptions(false); }} className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-50 w-full text-left">
                <Trash2 size={16} className="mr-2" /> Clear Chat
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mx-4 mt-4 rounded-r-lg">
          <div className="flex items-center">
            <AlertCircle size={20} className="text-red-500 mr-2" />
            <p className="text-red-700">{error}</p>
            <button onClick={retryLastMessage} className="ml-auto text-red-600 hover:text-red-800 underline text-sm">Retry</button>
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
            <div className={`flex items-end space-x-2 max-w-xs lg:max-w-2xl ${msg.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              {msg.type === 'persona' && (
                // ✅ Avatar for persona messages
                <div className="flex-shrink-0">
                  {renderAvatar(msg.persona.avatar, msg.persona.color, "w-8 h-8 rounded-full")}
                </div>
              )}
              <div className={`group relative px-4 py-3 rounded-2xl shadow-md ${msg.type === 'user' ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' : msg.isError ? 'bg-red-50 text-red-800 border border-red-200' : 'bg-white/90 backdrop-blur-sm text-gray-800 border border-gray-200/50'}`}>
                <button onClick={() => navigator.clipboard.writeText(msg.content)} className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 p-1 bg-gray-600 text-white rounded-full text-xs hover:bg-gray-700 transition-all duration-200">
                  <Copy size={12} />
                </button>
                <div className="pr-4">
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  <p className={`text-xs mt-1 ${msg.type === 'user' ? 'text-blue-100' : msg.isError ? 'text-red-600' : 'text-gray-500'}`}>{msg.time}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start animate-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-end space-x-2">
              {/* ✅ Avatar while typing */}
              {renderAvatar(persona.avatar, persona.gradient, "w-8 h-8 rounded-full")}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 border border-gray-200/50 shadow-md">
                <div className="flex items-center space-x-1">
                  <Sparkles size={16} className="text-purple-500 animate-pulse" />
                  <span className="text-sm text-gray-600">Thinking...</span>
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white/80 backdrop-blur-md border-t border-gray-200/50 flex items-end space-x-3">
        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type your message..."
          className="flex-1 resize-none max-h-28 p-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/90"
        />
        <button onClick={handleSendMessage} className="p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors">
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default Chat;
