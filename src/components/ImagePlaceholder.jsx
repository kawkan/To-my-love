import { Image } from 'lucide-react';

export function ImagePlaceholder({ compact = false, src, alt = 'รูปความทรงจำ' }) {
  return (
    <div className={compact ? 'image-placeholder compact' : 'image-placeholder'}>
      {src ? <img src={src} alt={alt} /> : <Image size={compact ? 20 : 28} />}
    </div>
  );
}
