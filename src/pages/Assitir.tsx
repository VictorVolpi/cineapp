import { ArrowLeft, Check, Heart, Share2, Star, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { Movie } from '@/lib/mockData';
import { getYouTubeEmbedUrl } from '@/lib/youtube';

interface WatchPageProps {
  movie: Movie;
  onBack: () => void;
}

export function WatchPage({ movie, onBack }: WatchPageProps) {
  const [inList, setInList] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  const accentColor = movie.accent || '#e11d48';

  const embedUrl = getYouTubeEmbedUrl(movie.trailerUrl, { autoplay: true });

  const handleShare = () => {
    navigator.clipboard
      .writeText(window.location.href)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {
        // Clipboard indisponível (permissão negada ou contexto inseguro): não exibe falso "copiado"
        setCopied(false);
      });
  };

  return (
    <main className="watch-page min-h-screen bg-zinc-950 text-white relative pb-20 selection:bg-red-600 selection:text-white pt-20">
      {/* Container Principal do Player */}
      <div className="relative w-full max-w-7xl mx-auto px-4 md:px-8">
        {/* Botão Voltar Sobreposto ao Player */}
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="bg-zinc-900/90 hover:bg-zinc-800 text-white px-4 py-2 rounded-full transition-all duration-200 flex items-center gap-2 text-sm font-bold border border-zinc-700/60 shadow-lg hover:scale-105 cursor-pointer"
          >
            <ArrowLeft size={18} /> Voltar para o catálogo
          </button>

          <span className="bg-red-600/20 text-red-500 border border-red-600/40 text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
            {movie.category}
          </span>
        </div>

        <div
          className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border border-zinc-800/80 bg-black"
          style={{
            boxShadow: `0 20px 60px -15px ${accentColor}33`,
          }}
        >
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={movie.title}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="relative w-full h-full flex flex-col items-center justify-center text-center p-8">
              <img
                src={movie.poster}
                alt=""
                width={480}
                height={720}
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-20 blur-xl scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent" />

              <div className="relative z-10 max-w-lg flex flex-col items-center">
                <Sparkles size={40} className="text-red-500 mb-4 animate-pulse" />
                <span className="text-xs uppercase tracking-widest text-red-400 font-black mb-2">
                  {movie.genre}
                </span>
                <h2 className="text-3xl md:text-5xl font-black mb-3">{movie.title}</h2>
                <p className="text-sm text-zinc-400">
                  O trailer para este título estará disponível em breve no canal oficial.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detalhes do Filme & Sidebar do Pôster */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto w-full pt-10 flex flex-col md:flex-row gap-10 items-start">
        {/* Pôster Oficial Lateral */}
        <div className="hidden lg:block w-64 shrink-0 rounded-2xl overflow-hidden shadow-2xl border border-zinc-800/80 bg-zinc-900 group">
          <img
            src={movie.poster}
            alt={movie.title}
            width={256}
            height={384}
            loading="lazy"
            decoding="async"
            className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Informações Textuais e Ações */}
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-zinc-800/80">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-red-500">
                  {movie.category}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                <span className="text-xs font-semibold text-zinc-400">{movie.genre}</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4">
                {movie.title}
              </h1>

              {/* Badges de Metadados */}
              <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm font-semibold text-zinc-300">
                <span className="bg-zinc-800 text-white px-2.5 py-1 rounded-lg font-bold border border-zinc-700">
                  {movie.rating}
                </span>
                <span className="bg-zinc-900/80 px-3 py-1 rounded-lg border border-zinc-800">
                  {movie.year}
                </span>
                <span className="bg-zinc-900/80 px-3 py-1 rounded-lg border border-zinc-800">
                  {movie.duration}
                </span>
                <span className="flex items-center gap-1.5 bg-yellow-500/10 text-yellow-500 px-3 py-1 rounded-lg border border-yellow-500/20 font-bold">
                  <Star size={15} className="fill-current" /> 9.5
                </span>
              </div>
            </div>

            {/* Botoeira de Ações */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setInList(!inList)}
                className={`px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 transition-all cursor-pointer border shadow-lg ${
                  inList
                    ? 'bg-zinc-800 text-white border-zinc-700'
                    : 'bg-white text-black hover:bg-zinc-200 border-white'
                }`}
              >
                <Check size={18} /> {inList ? 'Na minha lista' : 'Minha lista'}
              </button>

              <button
                type="button"
                onClick={() => setIsLiked(!isLiked)}
                className={`p-3.5 rounded-2xl transition-all cursor-pointer border shadow-lg ${
                  isLiked
                    ? 'bg-red-600/20 text-red-500 border-red-600/50'
                    : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:text-white hover:bg-zinc-800'
                }`}
                aria-label="Favoritar"
              >
                <Heart size={20} className={isLiked ? 'fill-current' : ''} />
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="p-3.5 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-2xl transition-all cursor-pointer shadow-lg relative"
                aria-label="Compartilhar"
              >
                <Share2 size={20} />
                {copied && (
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs px-2 py-1 rounded-md font-bold whitespace-nowrap shadow-md">
                    Link copiado!
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Sinopse */}
          <div className="pt-6">
            <h3 className="text-lg font-bold mb-3 text-zinc-200">Sinopse</h3>
            <p className="text-zinc-300 text-base md:text-lg leading-relaxed font-normal max-w-4xl">
              {movie.description}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}