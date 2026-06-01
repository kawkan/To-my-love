import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="footer">
      <span>♡</span>
      <p>ขอบคุณที่เข้ามาเป็นความสุขของผมนะครับ</p>
      <span>♡</span>
      <div className="footer-line">
        <i />
        <Heart size={30} fill="currentColor" />
        <i />
      </div>
    </footer>
  );
}
