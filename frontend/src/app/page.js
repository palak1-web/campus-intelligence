'use client';

import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const [messages, setMessages] = useState([
    { role: 'model', text: "Welcome to the Unified Campus Intelligence Dashboard! Ask me about the cafeteria menu, library books, or upcoming college fests." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Naye messages par auto-scroll karne ke liye ref
  const chatEndRef = useRef(null);

  // Jab bhi messages array badlega, scroll niche chala jayega
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (customQuery) => {
    // Agar pehle se loading chal rahi hai toh dobara send na ho
    if (loading) return; 

    const queryToSend = customQuery || input;
    if (!queryToSend.trim()) return;

    if (!customQuery) setInput('');
    setLoading(true);

    // Append user message immediately to the UI
    setMessages((prev) => [...prev, { role: 'user', text: queryToSend }]);

    try {
      const res = await fetch('http://localhost:5001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: queryToSend }),
      });

      const data = await res.json();
      if (res.ok) {
        const aiReply = data.reply || data.response || "No structured text returned from the node bridge.";
        setMessages((prev) => [...prev, { role: 'model', text: aiReply }]);
      } else {
        setMessages((prev) => [...prev, { role: 'model', text: "⚠️ Router received your query but backend connection failed." }]);
      }
    } catch (error) {
      setMessages((prev) => [...prev, { role: 'model', text: "⚠️ Cannot connect to port 5000 router server. Ensure node is running." }]);
    } finally {
      setLoading(false);
    }
  };

  // Enter key press handler (Page reload stop karne ke liye)
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Page reload ko rokta hai
      sendMessage();
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f1f5f9', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* SIDEBAR NAVIGATION CONTROLS */}
      <div style={{ width: '300px', backgroundColor: '#0f172a', color: '#fff', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0 0 10px 0', borderBottom: '1px solid #334155', paddingBottom: '12px' }}>🏫 Campus Control</h2>
        <p style={{ fontSize: '13px', color: '#94a3b8', margin: '0' }}>Click quick actions to query underlying dynamic Python MCP processes:</p>
        
        {/* Widget 1: Cafeteria */}
        <div onClick={() => !loading && sendMessage("What is on the cafeteria menu today?")} style={{ backgroundColor: '#1e293b', padding: '14px', borderRadius: '8px', cursor: loading ? 'not-allowed' : 'pointer', transition: '0.2s', border: '1px solid #334155', opacity: loading ? 0.6 : 1 }}>
          <div style={{ fontSize: '15px', fontWeight: '600' }}>🍔 Cafeteria Registry</div>
          <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>Fetch real-time daily menu data streams.</div>
        </div>

        {/* Widget 2: Library */}
        <div onClick={() => !loading && sendMessage("Is Introduction to C++ book available?")} style={{ backgroundColor: '#1e293b', padding: '14px', borderRadius: '8px', cursor: loading ? 'not-allowed' : 'pointer', transition: '0.2s', border: '1px solid #334155', opacity: loading ? 0.6 : 1 }}>
          <div style={{ fontSize: '15px', fontWeight: '600' }}>📚 Library Database</div>
          <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>Verify active textbook counts instantly.</div>
        </div>

        {/* Widget 3: Events */}
        <div onClick={() => !loading && sendMessage("Are there any upcoming hackathons or events?")} style={{ backgroundColor: '#1e293b', padding: '14px', borderRadius: '8px', cursor: loading ? 'not-allowed' : 'pointer', transition: '0.2s', border: '1px solid #334155', opacity: loading ? 0.6 : 1 }}>
          <div style={{ fontSize: '15px', fontWeight: '600' }}>📅 Events Terminal</div>
          <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>List upcoming fests on the campus timeline.</div>
        </div>
      </div>

      {/* WORKSPACE CONTENT AREA */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh' }}>
        {/* Top Header Status */}
        <div style={{ backgroundColor: '#fff', padding: '18px 24px', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h1 style={{ margin: 0, fontSize: '20px', fontWeight: '700', color: '#1e293b' }}>AI Assistant Workspace</h1>
          <span style={{ fontSize: '12px', backgroundColor: '#dcfce7', color: '#15803d', padding: '6px 12px', borderRadius: '20px', fontWeight: 'bold' }}>● Router Gateway Connected</span>
        </div>

        {/* Dynamic Chats Message Frame */}
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
              <div style={{ 
                maxWidth: '70%', 
                padding: '12px 16px', 
                borderRadius: '10px', 
                fontSize: '15px',
                lineHeight: '1.5',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                backgroundColor: msg.role === 'user' ? '#2563eb' : '#fff',
                color: msg.role === 'user' ? '#fff' : '#334155',
                border: msg.role === 'user' ? 'none' : '1px solid #e2e8f0'
              }}>
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ color: '#64748b', fontSize: '14px', fontStyle: 'italic' }}>
              ⚡ Interrogating Python MCP services over stdio pipe...
            </div>
          )}
          {/* Scroll Target */}
          <div ref={chatEndRef} />
        </div>

        {/* Footer Input Pipeline */}
        <div style={{ backgroundColor: '#fff', padding: '20px 24px', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '12px' }}>
          <input
            type="text"
            value={input}
            disabled={loading} // Loading ke waqt disabled
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown} // Fix: Custom keydown function
            placeholder={loading ? "Waiting for MCP response..." : "Type a campus management query..."}
            style={{ flex: 1, padding: '12px 16px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none', backgroundColor: loading ? '#f1f5f9' : '#fff' }}
          />
          <button 
            onClick={() => sendMessage()} 
            disabled={loading} // Loading ke waqt disabled
            style={{ padding: '12px 20px', backgroundColor: loading ? '#93c5fd' : '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '14px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer' }}
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </div>

    </div>
  );
}