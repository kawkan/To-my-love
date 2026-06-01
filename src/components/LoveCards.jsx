import { Heart, RefreshCw, X } from 'lucide-react';
import { useState } from 'react';
import { cards, memories, reasons } from '../data/loveContent.js';
import { ImagePlaceholder } from './ImagePlaceholder.jsx';

function ReasonsCard() {
  return (
    <div className="reason-list">
      {reasons.map(({ icon: Icon, text }) => (
        <div className="reason-item" key={text}>
          <span className="round-icon">
            <Icon size={32} />
          </span>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

function MemoriesCard() {
  return (
    <div className="timeline">
      {memories.map((memory) => (
        <div className="timeline-row" key={memory.text}>
          <span className="timeline-dot">❤</span>
          <ImagePlaceholder compact src={memory.image} alt={memory.text} />
          <p>
            {memory.text}
            <br />
            <span>❤</span>
          </p>
        </div>
      ))}
    </div>
  );
}

function MessageCard() {
  return (
    <div className="quote-box">
      <span className="quote-mark">“</span>
      <p>
        ขอบคุณที่เข้ามาเป็นส่วนหนึ่งของชีวิตผม ทำให้ผมรู้จักความรักที่อบอุ่นและมีความหมายที่สุดเลยครับ
        ผมโชคดีมากๆ ที่มีเธออยู่ข้างๆ กัน
      </p>
      <Heart className="quote-heart" size={48} />
    </div>
  );
}

function LoveLetterModal({ onClose }) {
  return (
    <div className="letter-overlay" role="presentation" onClick={onClose}>
      <section
        className="letter-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="letter-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="letter-close" type="button" aria-label="ปิดข้อความ" onClick={onClose}>
          <X size={34} />
        </button>
        <span className="letter-sparkle sparkle-one">❤</span>
        <span className="letter-sparkle sparkle-two">❤</span>
        <span className="letter-sparkle sparkle-three">❤</span>
        <header className="letter-header">
          <h3 id="letter-title">ข้อความในใจของผม</h3>
          <p>ข้อความนี้มีไว้สำหรับเธอคนเดียว</p>
        </header>
        <div className="letter-envelope">
          <span>❤</span>
        </div>
        <div className="letter-paper">
          <p>ขอบคุณที่เข้ามาเป็นส่วนที่ดีที่สุดในชีวิตของผม</p>
          <i>❤</i>
          <p>ตั้งแต่วันที่มีเธอ ทุกวันของผมก็เต็มไปด้วยรอยยิ้มและความสุข</p>
          <i>❤</i>
          <p>เธอคือคนสำคัญที่ทำให้หัวใจของผมอบอุ่นเสมอ</p>
          <i>❤</i>
          <p>ไม่ว่าจะผ่านไปนานแค่ไหน ผมก็ยังอยากมีเธออยู่ตรงนี้ทุกวัน</p>
          <strong>รักเธอนะ 💗</strong>
        </div>
        <div className="letter-signature">
          <span />
          <p>จากใจของผม</p>
          <span />
        </div>
        <div className="letter-actions">
          <button className="open-heart" type="button" onClick={onClose}>
            <Heart size={20} fill="white" />
            ปิดข้อความ
          </button>
          <button className="reread-button" type="button">
            <RefreshCw size={20} />
            อ่านข้อความอีกครั้ง
          </button>
        </div>
      </section>
    </div>
  );
}

function EnvelopeCard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="envelope-wrap">
        <div className="envelope">
          <span className="seal">❤</span>
        </div>
        <p>มีบางอย่างที่อยากบอกเธอจากใจของผมจริงๆ</p>
        <button className="open-heart" type="button" onClick={() => setIsOpen(true)}>
          กดเพื่อดูความในใจ
          <Heart size={20} fill="white" />
        </button>
      </div>
      {isOpen ? <LoveLetterModal onClose={() => setIsOpen(false)} /> : null}
    </>
  );
}

const renderCardContent = (type) => {
  if (type === 'reasons') return <ReasonsCard />;
  if (type === 'memories') return <MemoriesCard />;
  if (type === 'message') return <MessageCard />;
  return <EnvelopeCard />;
};

export function LoveCards() {
  return (
    <section className="cards-grid" id="section-1">
      {cards.map(({ title, type, icon: Icon }) => (
        <article className="love-card" key={title}>
          <h2>
            <Icon size={30} fill="currentColor" />
            {title}
          </h2>
          {renderCardContent(type)}
        </article>
      ))}
    </section>
  );
}
