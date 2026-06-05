import React, { useState, useEffect, useRef, useCallback } from 'react';
import { chatAPI } from '../services/api';
import './AIChat.css';

function formatMsg(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br/>');
}

function Message({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`msg-wrap ${isUser ? 'msg-user' : 'msg-ai'}`}>
      {!isUser && (
        <div className="msg-avatar ai-avatar">
          <svg width="16" height="16" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="8" fill="url(#mgl)"/>
            <path d="M14 7v14M7 14h14" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            <defs><linearGradient id="mgl" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ec4899"/><stop offset="1" stopColor="#8b5cf6"/>
            </linearGradient></defs>
          </svg>
        </div>
      )}
      <div className="msg-bubble" dangerouslySetInnerHTML={{ __html: formatMsg(msg.content) }} />
      {isUser && <div className="msg-avatar user-avatar" />}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="msg-wrap msg-ai">
      <div className="msg-avatar ai-avatar">
        <svg width="16" height="16" viewBox="0 0 28 28" fill="none">
          <rect width="28" height="28" rx="8" fill="url(#tgl)"/>
          <path d="M14 7v14M7 14h14" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          <defs><linearGradient id="tgl" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ec4899"/><stop offset="1" stopColor="#8b5cf6"/>
          </linearGradient></defs>
        </svg>
      </div>
      <div className="msg-bubble typing-bubble">
        <span /><span /><span />
      </div>
    </div>
  );
}

const SUGGESTIONS = [
  { icon: '🤒', text: 'What are common symptoms of the flu?' },
  { icon: '😴', text: 'How can I improve my sleep quality?' },
  { icon: '☀️', text: 'What does vitamin D deficiency feel like?' },
  { icon: '❤️', text: 'How to lower blood pressure naturally?' },
  { icon: '🧠', text: 'Tips to reduce stress and anxiety?' },
  { icon: '💊', text: 'What vitamins should I take daily?' },
];

export default function AIChat({ user }) {
  const [chats, setChats]           = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages]     = useState([]);
  const [input, setInput]           = useState('');
  const [loading, setLoading]       = useState(false);
  const [sending, setSending]       = useState(false);
  const [sideOpen, setSideOpen]     = useState(true);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  const loadChats = useCallback(async () => {
    try { const data = await chatAPI.getAllChats(); setChats(data); }
    catch { /* silent */ }
  }, []);

  useEffect(() => { loadChats(); }, [loadChats]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const selectChat = async (chat) => {
    if (activeChat?.id === chat.id) return;
    setActiveChat(chat);
    setLoading(true);
    try { const data = await chatAPI.getChat(chat.id); setMessages(data.messages || []); }
    catch { setMessages([]); }
    finally { setLoading(false); }
  };

  const newChat = async () => {
    try {
      const chat = await chatAPI.createChat();
      setChats(prev => [chat, ...prev]);
      setActiveChat(chat);
      setMessages([]);
    } catch { /* silent */ }
  };

  const deleteChat = async (e, id) => {
    e.stopPropagation();
    try {
      await chatAPI.deleteChat(id);
      setChats(prev => prev.filter(c => c.id !== id));
      if (activeChat?.id === id) { setActiveChat(null); setMessages([]); }
    } catch { /* silent */ }
  };

  const sendMessage = async (e) => {
    e?.preventDefault();
    const content = input.trim();
    if (!content || sending) return;

    let chat = activeChat;
    if (!chat) {
      try { chat = await chatAPI.createChat(); setChats(prev => [chat, ...prev]); setActiveChat(chat); }
      catch { return; }
    }

    setMessages(prev => [...prev, { role: 'user', content, id: Date.now() }]);
    setInput('');
    setSending(true);

    try {
      const response = await chatAPI.sendMessage(chat.id, content);
      setMessages(prev => [...prev, response]);
      loadChats();
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        id: Date.now() + 1,
      }]);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(e); }
  };

  const handleSuggestion = (text) => {
    setInput(text);
    setTimeout(() => sendMessage(), 100);
  };

  return (
    <div className="aichat">
      {/* Sidebar */}
      <div className={`chat-sidebar ${sideOpen ? 'open' : ''}`}>
        <div className="chat-sidebar-header">
          <button className="new-chat-btn" onClick={newChat}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            New Chat
          </button>
          <button className="sidebar-toggle" onClick={() => setSideOpen(false)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div className="chat-list">
          {chats.length === 0 && <div className="chat-empty-list">No conversations yet</div>}
          {chats.map(chat => (
            <div
              key={chat.id}
              className={`chat-item ${activeChat?.id === chat.id ? 'active' : ''}`}
              onClick={() => selectChat(chat)}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              <span className="chat-item-title">{chat.title || 'New Chat'}</span>
              <button className="chat-item-del" onClick={(e) => deleteChat(e, chat.id)}>×</button>
            </div>
          ))}
        </div>
      </div>

      {/* Main */}
      <div className="chat-main">
        {/* Topbar */}
        <div className="chat-topbar">
          {!sideOpen && (
            <button className="chat-topbar-btn" onClick={() => setSideOpen(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
          )}
          <div className="chat-topbar-title">
            {activeChat ? (activeChat.title || 'New Chat') : 'AI Health Assistant'}
          </div>
          <div className="chat-topbar-badge">
            <span className="online-dot" />
            AI Health Assistant
          </div>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {!activeChat && !loading && (
            <div className="chat-welcome">
              <div className="welcome-glow" />
              <div className="welcome-icon">
                <svg width="40" height="40" viewBox="0 0 28 28" fill="none">
                  <rect width="28" height="28" rx="10" fill="url(#wgl)"/>
                  <path d="M14 7v14M7 14h14" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                  <defs><linearGradient id="wgl" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#ec4899"/><stop offset="1" stopColor="#8b5cf6"/>
                  </linearGradient></defs>
                </svg>
              </div>
              <h2>Hello, {user?.name?.split(' ')[0] || 'there'} 👋</h2>
              <p>I'm your <strong>AI Health Assistant</strong>. Ask me anything about health, symptoms, medications, or wellness.</p>
              <div className="welcome-suggestions">
                {SUGGESTIONS.map(s => (
                  <button
                    key={s.text}
                    className="suggestion-chip"
                    onClick={() => handleSuggestion(s.text)}
                  >
                    <span className="chip-icon">{s.icon}</span>
                    {s.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading && (
            <div className="chat-loading">
              <div className="loading-dots"><span/><span/><span/></div>
            </div>
          )}

          {messages.map((msg, i) => <Message key={msg.id || i} msg={msg} />)}
          {sending && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="chat-input-area">
          <form onSubmit={sendMessage} className="chat-input-form">
            <div className="input-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <textarea
              ref={inputRef}
              className="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me about your health..."
              rows={1}
              disabled={sending}
            />
            <button type="submit" className={`chat-send-btn ${input.trim() ? 'active' : ''}`} disabled={!input.trim() || sending}>
              {sending ? (
                <span className="send-spinner" />
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              )}
            </button>
          </form>
          <div className="chat-disclaimer">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            AI responses are for informational purposes only. Always consult a qualified healthcare professional.
          </div>
        </div>
      </div>
    </div>
  );
}