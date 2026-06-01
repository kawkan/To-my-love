import { Heart, Image } from 'lucide-react';
import { heroPhoto } from '../data/loveContent.js';

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="floating-heart heart-a">❤</div>
      <div className="floating-heart heart-b">❤</div>
      <div className="floating-heart heart-c">❤</div>
      <div className="hero-copy">
        <h1>
          ถึงคนที่
          <span>ผมรักที่สุด</span>
        </h1>
        <div className="divider">
          <span />
          <Heart size={22} fill="currentColor" />
          <span />
        </div>
        <p>ทุกช่วงเวลาที่มีเธอ คือความสุขที่สุดของผม</p>
        <button className="love-pill" type="button">
          <Heart size={24} fill="white" />
          เธอคือรอยยิ้มของผมเสมอ
        </button>
      </div>

      <div className="heart-photo" aria-label="พื้นที่ใส่รูปภาพ">
        <div className="heart-frame">
          <svg className="heart-svg" viewBox="0 0 700 620" aria-hidden="true">
            <defs>
              <linearGradient id="outerHeart" x1="80" y1="70" x2="620" y2="590" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#fff7fb" />
                <stop offset="0.24" stopColor="#ff7bad" />
                <stop offset="0.48" stopColor="#fff" />
                <stop offset="0.74" stopColor="#ff76aa" />
                <stop offset="1" stopColor="#fff6fa" />
              </linearGradient>
              <radialGradient id="heartFill" cx="48%" cy="42%" r="65%">
                <stop offset="0" stopColor="#fff" />
                <stop offset="0.68" stopColor="#fff5f8" />
                <stop offset="1" stopColor="#ffd8e5" />
              </radialGradient>
              <filter id="heartGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <clipPath id="photoHeartClip">
                <path d="M350 535 C258 450 116 348 116 210 C116 114 237 81 350 186 C463 81 584 114 584 210 C584 348 442 450 350 535 Z" />
              </clipPath>
            </defs>
            <path
              className="heart-orbit"
              d="M108 482 C235 406 449 570 632 395"
              fill="none"
              stroke="rgba(255,255,255,.9)"
              strokeWidth="3"
            />
            <path
              d="M350 579 C245 482 80 365 80 205 C80 91 222 52 350 171 C478 52 620 91 620 205 C620 365 455 482 350 579 Z"
              fill="none"
              stroke="url(#outerHeart)"
              strokeWidth="34"
              filter="url(#heartGlow)"
            />
            <path
              d="M350 579 C245 482 80 365 80 205 C80 91 222 52 350 171 C478 52 620 91 620 205 C620 365 455 482 350 579 Z"
              fill="url(#heartFill)"
              stroke="rgba(255,255,255,.92)"
              strokeWidth="8"
            />
            <image
              href={heroPhoto}
              x="104"
              y="82"
              width="492"
              height="470"
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#photoHeartClip)"
            />
            <path
              d="M350 535 C258 450 116 348 116 210 C116 114 237 81 350 186 C463 81 584 114 584 210 C584 348 442 450 350 535 Z"
              fill="rgba(255, 214, 229, .18)"
            />
            <path
              d="M350 535 C258 450 116 348 116 210 C116 114 237 81 350 186 C463 81 584 114 584 210 C584 348 442 450 350 535 Z"
              fill="none"
              stroke="#ff9fbe"
              strokeWidth="2"
              strokeDasharray="8 8"
            />
          </svg>
          <div className="heart-inner">
            <div className="photo-badge">
              <Image size={22} />
              <span>รูปของเรา</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
