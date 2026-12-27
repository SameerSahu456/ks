import { useState } from 'react';
import { Camera } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  objectPosition,
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F0EDE8] via-[#E8E3DB] to-[#DDD7CD] text-[#69655E] p-6 text-center ${className}`}
      >
        <Camera className="w-6 h-6 opacity-50 mb-2" strokeWidth={1.35} />
        <span className="font-editorial text-lg text-[#141413]/80">{title || alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#ECEAE6] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={objectPosition ? { objectPosition } : undefined}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
