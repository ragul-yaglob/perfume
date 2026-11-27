import React, { useState, useRef } from 'react';

interface VideoBackgroundProps {
  videoSrc?: string;
  posterSrc: string;
  alt?: string;
  overlayOpacity?: number;
  className?: string;
  children?: React.ReactNode;
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({
  videoSrc,
  posterSrc,
  alt = 'AURELLE Luxury Perfume',
  overlayOpacity = 0.6,
  className = '',
  children,
}) => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* High-res Image Poster with slow ambient breathe */}
      <img
        src={posterSrc}
        alt={alt}
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
          videoLoaded && !hasError ? 'opacity-0' : 'opacity-100 scale-105'
        }`}
        loading="lazy"
      />

      {/* Video element if provided and supported */}
      {videoSrc && !hasError && (
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          onLoadedData={() => setVideoLoaded(true)}
          onError={() => setHasError(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Luxury Cinematic Gradient Overlays */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(to bottom, rgba(8,8,8,0.85) 0%, rgba(8,8,8,${overlayOpacity}) 50%, rgba(8,8,8,0.95) 100%),
            radial-gradient(ellipse at center, transparent 35%, rgba(8,8,8,0.85) 100%)
          `,
        }}
      />

      {/* Golden Warm Vignette */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle at 50% 65%, rgba(214, 180, 119, 0.15) 0%, transparent 60%)',
        }}
      />

      {/* Child Content */}
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
};
