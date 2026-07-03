import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Send, Paperclip, Clock, ArrowRight, X, FileText, Image } from 'lucide-react';
import { doctors, sampleChatMessages, type ChatMessage } from '@/data/veterinary';

export default function Consultation() {
  const { id } = useParams<{ id: string }>();
  const [messages, setMessages] = useState<ChatMessage[]>(sampleChatMessages);
  const [inputText, setInputText] = useState('');
  const [elapsed] = useState('00:12:34');
  const [showUpload, setShowUpload] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const doctor = doctors.find((d) => d.id === Number(id)) || doctors[0];

  useEffect(() => { window.scrollTo(0, 0); messagesEndRef.current?.scrollIntoView(); }, []);
  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMsg: ChatMessage = {
      id: messages.length + 1, sender: 'user', text: inputText.trim(),
      time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((p) => [...p, newMsg]);
    setInputText('');
    setTimeout(() => {
      const reply: ChatMessage = {
        id: messages.length + 2, sender: 'doctor',
        text: 'شكراً لمشاركتك. سأقوم بمراجعة الحالة وسأرد عليك خلال دقائق.',
        time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((p) => [...p, reply]);
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-[72px] bg-bg-cream flex flex-col h-[calc(100vh-72px)]">
      {/* Top Bar */}
      <div className="bg-white border-b border-border-light px-4 py-3 flex items-center gap-4">
        <Link to="/veterinary" className="p-2 hover:bg-bg-warm rounded-lg transition-colors"><ArrowRight size={20} className="text-text-primary" /></Link>
        <img src={doctor.image} alt={doctor.name} className="w-10 h-10 rounded-full object-cover" />
        <div className="flex-1">
          <h3 className="font-cairo font-semibold text-sm text-text-primary">{doctor.name}</h3>
          <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-success" /><span className="text-success text-xs">الاستشارة جارية</span></div>
        </div>
        <div className="flex items-center gap-2 text-text-muted"><Clock size={16} /><span className="text-sm font-mono">{elapsed}</span></div>
      </div>

      {/* Main Chat */}
      <div className="flex-1 flex overflow-hidden">
        {/* Messages */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => {
              if (msg.sender === 'system') return (
                <div key={msg.id} className="text-center"><span className="inline-block bg-bg-warm text-text-muted text-xs px-4 py-1.5 rounded-full">{msg.text}</span><p className="text-text-muted/50 text-[10px] mt-1">{msg.time}</p></div>
              );
              const isDoctor = msg.sender === 'doctor';
              return (
                <div key={msg.id} className={`flex gap-2 ${isDoctor ? 'flex-row' : 'flex-row-reverse'}`}>
                  {isDoctor && <img src={doctor.image} alt="doc" className="w-8 h-8 rounded-full object-cover flex-shrink-0 self-end" />}
                  <div className={`max-w-[75%] ${isDoctor ? 'text-right' : 'text-left'}`}>
                    <div className={`px-4 py-2.5 text-sm leading-relaxed ${isDoctor ? 'bg-bg-warm text-text-primary rounded-2xl rounded-br-none' : 'bg-primary-red text-white rounded-2xl rounded-bl-none'}`}>{msg.text}</div>
                    <p className={`text-[10px] mt-1 ${isDoctor ? 'text-text-muted' : 'text-text-muted/60'}`}>{msg.time}</p>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="bg-white border-t border-border-light px-4 py-3">
            {showUpload && (
              <div className="mb-3 p-4 border-2 border-dashed border-border-light rounded-xl bg-bg-warm/50 text-center">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-text-primary font-medium">إرفاق ملف</span>
                  <button onClick={() => setShowUpload(false)} className="p-1 hover:bg-white rounded"><X size={16} className="text-text-muted" /></button>
                </div>
                <div className="flex items-center justify-center gap-6">
                  <button className="flex flex-col items-center gap-1 p-3 hover:bg-white rounded-xl transition-colors"><Image size={24} className="text-primary-red" /><span className="text-xs text-text-muted">صورة</span></button>
                  <button className="flex flex-col items-center gap-1 p-3 hover:bg-white rounded-xl transition-colors"><FileText size={24} className="text-primary-red" /><span className="text-xs text-text-muted">مستند</span></button>
                </div>
              </div>
            )}
            <div className="flex items-center gap-2">
              <button onClick={() => setShowUpload(!showUpload)} className="p-2.5 text-primary-red hover:bg-bg-warm rounded-full transition-colors flex-shrink-0"><Paperclip size={20} /></button>
              <input type="text" placeholder="اكتب رسالتك..." value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleSend(); }}}
                className="flex-1 bg-bg-warm border border-border-light rounded-full px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary-red" />
              <button onClick={handleSend} disabled={!inputText.trim()}
                className="p-2.5 bg-primary-red text-white rounded-full hover:bg-primary-red-dark transition-colors disabled:opacity-50 flex-shrink-0"><Send size={20} /></button>
            </div>
          </div>
        </div>

        {/* Side Panel */}
        <div className="hidden lg:block w-80 bg-bg-warm border-r border-border-light p-6 overflow-y-auto">
          <div className="text-center mb-6">
            <img src={doctor.image} alt={doctor.name} className="w-16 h-16 rounded-full object-cover mx-auto mb-3 border-2 border-white" />
            <h3 className="font-cairo font-semibold text-text-primary">{doctor.name}</h3>
            <p className="text-accent-gold text-sm">{doctor.specialty}</p>
          </div>
          <div className="space-y-3 mb-6">
            <div className="bg-white rounded-xl p-4"><p className="text-text-muted text-xs mb-1">الحالة</p><div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-success" /><span className="text-success text-sm font-medium">جارية</span></div></div>
            <div className="bg-white rounded-xl p-4"><p className="text-text-muted text-xs mb-1">المدة</p><p className="font-mono text-text-primary font-medium">{elapsed}</p></div>
            <div className="bg-white rounded-xl p-4"><p className="text-text-muted text-xs mb-1">السعر</p><p className="text-text-primary font-medium">{doctor.price} ر.س</p></div>
          </div>
          <button className="w-full bg-error text-white font-cairo font-semibold py-3 rounded-xl hover:bg-error/90 transition-colors">إنهاء الاستشارة</button>
        </div>
      </div>
    </div>
  );
}
