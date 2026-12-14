import { useState, useEffect } from 'react';
import type { Movie } from '@/lib/mockData';
import { getYouTubeEmbedUrl } from '@/lib/youtube';

interface MovieCardProps {
  movie: Movie;
  onOpen: (id: string) => void;
}

export function MovieCard({ movie, onOpen }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const embedUrl = getYouTubeEmbedUrl(movie.trailerUrl, {
    autoplay: true,
    mute: true,
    controls: false,
    loop: true,
  });

  // Ativa o vídeo após 1 segundo com o mouse sobre o card
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isHovered && embedUrl) {
      timer = setTimeout(() => setShowVideo(true), 1000);
    } else {
      setShowVideo(false);
    }
    return () => clearTimeout(timer);
  }, [isHovered, embedUrl]);

  const isImage = movie.poster.startsWith('/') || movie.poster.startsWith('http');
  const accentColor = movie.accent || '#18181b';

  return (
    <button
      type="button"
      onClick={() => onOpen(movie.id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group text-left cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 rounded-2xl flex flex-col w-full h-full relative"
    >
      <div
        className="relative w-full aspect-[365/547] overflow-hidden rounded-2xl bg-zinc-900 shadow-xl transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-red-600/30 shrink-0 z-10"
        style={{
          background: `linear-gradient(145deg, ${accentColor} 0%, #09090b 74%)`,
        }}
      >
        {/* Pôster Estático */}
        {isImage ? (
          <img
            src={movie.poster}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              showVideo ? 'opacity-0' : 'opacity-100'
            }`}
            width={220}
            height={330}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex flex-col justify-between p-6 h-full relative z-10">
            <span className="text-3xl font-black text-white/30 uppercase tracking-widest">
              {movie.poster}
            </span>
            <div>
              <strong className="text-base font-bold text-white block truncate">
                {movie.title}
              </strong>
              <small className="text-xs text-zinc-400 block mt-1">{movie.genre}</small>
            </div>
          </div>
        )}

        {/* Video do Trailer no Hover preenchendo o card verticalmente */}
        {showVideo && embedUrl && (
          <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden flex items-center justify-center">
            <iframe
              src={embedUrl}
              title={movie.title}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="w-[300%] h-[180%] max-w-none border-0 pointer-events-none object-cover"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
          </div>
        )}
      </div>

      <div className="mt-2.5 w-full">
        <h3 className="font-bold text-sm text-white truncate group-hover:text-red-500 transition-colors">
          {movie.title}
        </h3>
        <p className="text-xs text-zinc-400 mt-0.5 font-medium">
          {movie.year} · <span className="text-zinc-500">{movie.category}</span>
        </p>
      </div>
    </button>
  );
}