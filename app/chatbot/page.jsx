"use client"
import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I\'m SalesBoost AI. I noticed a 12% drop in engagement from your "New Segment" customers this week. Would you like me to draft a re-engagement email campaign or help with something else?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleFileChange = (e) => {
      const file = e.target.files[0];
      if (file) {
          // create local preview URL for images if needed, or just store the file info
          setSelectedFile({
              name: file.name,
              size: (file.size / 1024).toFixed(1) + ' KB',
              type: file.type.startsWith('image/') ? 'image' : 'file',
              url: URL.createObjectURL(file)
          });
      }
      e.target.value = ''; // reset
  };

  const clearFile = () => {
      setSelectedFile(null);
  };

  const handleSend = async () => {
    if ((!input.trim() && !selectedFile) || isLoading) return;

    // construct outgoing message locally
    const fileAttachment = selectedFile ? { ...selectedFile } : null;
    const finalInputText = input.trim() || (fileAttachment ? `Shared a file: ${fileAttachment.name}` : '');
    
    const userMessage = { 
        role: 'user', 
        content: finalInputText,
        attachment: fileAttachment
    };
    
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setSelectedFile(null);
    setIsLoading(true);

    // Filter out attachment data before sending to the backend because the current AI API route only parses string content
    const backendMessages = newMessages.map(m => ({ 
        role: m.role, 
        content: m.content + (m.attachment ? ` (User shared attached file named: ${m.attachment.name})` : '')
    }));

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: backendMessages }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessages((prev) => [...prev, data.message]);
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }]);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Connection failed. Please check your network and try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 180px)' }}>
      <div style={{ marginBottom: '24px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Ask questions about your sales data or get product recommendations.</p>
      </div>

      <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden', position: 'relative' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {messages.map((msg, index) => {
            const isUser = msg.role === 'user';
            return (
              <div key={index} style={{ display: 'flex', gap: '12px', maxWidth: '80%', alignSelf: isUser ? 'flex-end' : 'flex-start', flexDirection: isUser ? 'row-reverse' : 'row' }}>
                {isUser ? (
                  <img src="https://ui-avatars.com/api/?name=Admin+User&background=6366f1&color=fff" style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
                ) : (
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <i className="ph ph-robot"></i>
                  </div>
                )}
                
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: isUser ? 'flex-end' : 'flex-start' }}>
                    {msg.attachment && (
                        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '8px', borderRadius: '8px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
                            {msg.attachment.type === 'image' ? (
                                <img src={msg.attachment.url} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
                            ) : (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '6px' }}>
                                    <i className="ph ph-file" style={{ fontSize: '1.5rem', color: 'var(--primary)' }}></i>
                                    <div>
                                        <div style={{ fontWeight: 600, color: '#fff' }}>{msg.attachment.name}</div>
                                        <div style={{ color: 'var(--text-muted)' }}>{msg.attachment.size}</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                    
                    <div style={{ background: isUser ? 'var(--primary)' : 'rgba(255,255,255,0.05)', color: isUser ? 'white' : 'var(--text-primary)', padding: '12px 16px', borderRadius: isUser ? '16px 4px 16px 16px' : '4px 16px 16px 16px', fontSize: '0.95rem', lineHeight: 1.5 }}>
                      {isUser ? msg.content : (
                        <ReactMarkdown 
                          components={{
                            p: ({node, ...props}) => <p style={{margin: '0 0 0.75em 0'}} {...props} />,
                            ul: ({node, ...props}) => <ul style={{margin: '0 0 0.75em 1.5em', listStyleType: 'disc'}} {...props} />,
                            ol: ({node, ...props}) => <ol style={{margin: '0 0 0.75em 1.5em', listStyleType: 'decimal'}} {...props} />,
                            li: ({node, ...props}) => <li style={{margin: '0 0 0.25em 0'}} {...props} />,
                            strong: ({node, ...props}) => <strong style={{fontWeight: 600, color: 'var(--accent)'}} {...props} />,
                            a: ({node, ...props}) => <a style={{color: '#6366f1', textDecoration: 'underline'}} {...props} />
                          }}
                        >
                          {msg.content}
                        </ReactMarkdown>
                      )}
                    </div>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div style={{ display: 'flex', gap: '12px', maxWidth: '80%' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <i className="ph ph-robot"></i>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: '4px 16px 16px 16px', color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                Thinking...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        {/* Chat Input Container */}
        <div style={{ borderTop: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column' }}>
          
          {/* Selected File Preview Area */}
          {selectedFile && (
              <div className="fade-in" style={{ padding: '12px 24px 0 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '8px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid var(--border-color)' }}>
                      {selectedFile.type === 'image' ? (
                          <img src={selectedFile.url} style={{ width: '30px', height: '30px', borderRadius: '4px', objectFit: 'cover' }} />
                      ) : (
                          <i className="ph ph-file-text" style={{ fontSize: '1.2rem', color: 'var(--primary)' }}></i>
                      )}
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', maxWidth: '150px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{selectedFile.name}</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{selectedFile.size}</span>
                      </div>
                      <button onClick={clearFile} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', padding: 0, marginLeft: '8px' }}>
                          <i className="ph ph-x"></i>
                      </button>
                  </div>
              </div>
          )}

          <div className="chat-input-wrapper" style={{ padding: '16px 24px', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <input type="file" ref={fileInputRef} style={{ display: 'none' }} onChange={handleFileChange} />
            <button className="icon-btn" onClick={() => fileInputRef.current?.click()} style={{ border: 'none', background: 'transparent' }} title="Attach a file">
                <i className="ph ph-paperclip"></i>
            </button>
            <input 
              type="text" 
              placeholder={selectedFile ? "Add a message about this file..." : "Type a message to SalesBoost AI..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              style={{ flex: 1, background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '10px 20px', color: 'white', outline: 'none', fontSize: '0.95rem' }} 
            />
            <button onClick={handleSend} disabled={isLoading || (!input.trim() && !selectedFile)} style={{ background: isLoading || (!input.trim() && !selectedFile) ? 'rgba(255,255,255,0.1)' : 'var(--primary)', color: 'white', border: 'none', width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: isLoading || (!input.trim() && !selectedFile) ? 'not-allowed' : 'pointer', transition: 'transform 0.2s', flexShrink: 0 }}>
                <i className="ph ph-paper-plane-right" style={{ fontSize: '1.2rem' }}></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
