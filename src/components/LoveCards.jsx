import { Heart } from 'lucide-react';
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
          <p>{memory.text}<br /><span>❤</span></p>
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

function EnvelopeCard() {
  return (
    <div className="envelope-wrap">
      <div className="envelope">
        <span className="seal">❤</span>
      </div>
      <p>มีบางอย่างที่อยากบอกเธอจากใจของผมจริงๆ</p>
      <button className="open-heart" type="button">
        กดเพื่อดูความในใจ
        <Heart size={20} fill="white" />
      </button>
    </div>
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
