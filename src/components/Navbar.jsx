import { Music } from 'lucide-react';

const links = ['หน้าแรก', 'เหตุผลที่รัก', 'ความทรงจำ', 'ข้อความจากใจ'];

export function Navbar() {
  return (
    <header className="navbar">
      <a className="brand" href="#home" aria-label="To My Love">
        To My Love <span>♡</span>
      </a>
      <nav className="nav-links" aria-label="เมนูหลัก">
        {links.map((link, index) => (
          <a className={index === 0 ? 'active' : ''} href={`#section-${index}`} key={link}>
            {link}
          </a>
        ))}
      </nav>
      <button className="music-button" type="button">
        <Music size={22} strokeWidth={2.4} />
        <span>เพลงของเรา</span>
        <span className="tiny-heart">❤</span>
      </button>
    </header>
  );
}
