import { useState, useEffect } from 'react';
import { MovieRow } from '@/components/MovieRow';
import { movies, categoryRows } from '@/lib/mockData';
import { getYouTubeEmbedUrl } from '@/lib/youtube';
import { Play, Info, Volume2, VolumeX } from 'lucide-react';

interface HomeProps {
  searchTerm: string;
  category: string;
  onCategory: (category: string) => void;
  onOpenMovie: (id: string) => void;
}

// React 18 ainda não reconhece fetchPriority; o atributo HTML em minúsculas funciona
const HIGH_PRIORITY = { fetchpriority: 'high' } as Record<string, string>;
const FALLBACK_TRAILER = 'https://www.youtube.com/watch?v=6glTfy2-eX4';

export function Home({ searchTerm, category, onCategory, onOpenMovie }: HomeProps) {
  const selectedCategory = category;
  const [showVideo, setShowVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // 1. Destaque Principal (Hero Movie)
  const featuredMovie = movies.find((m) => m.featured) || movies[0];

  // Embed validado (youtube-nocookie) para o fundo do Hero; null se a URL for inválida
  const heroTrailerUrl = getYouTubeEmbedUrl(featuredMovie.trailerUrl || FALLBACK_TRAILER, {
    autoplay: true,
    mute: isMuted,
    controls: false,
    loop: true,
  });

  // Timer para alternar da Capa Estática para o Trailer de Fundo após 2.5 segundos
  useEffect(() => {
    setShowVideo(false);
    const timer = setTimeout(() => {
      setShowVideo(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, [featuredMovie.id]);

  // 2. Filtro Geral por Busca ou por Categoria
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    if (selectedCategory === 'Todos' || selectedCategory === 'Início') {
      return matchesSearch;
    }

    if (selectedCategory === 'Bombando') {
      return matchesSearch && movie.year >= 2023;
    }

    if (selectedCategory === 'Minha Lista') {
      return matchesSearch && movie.featured;
    }

    // Trata 'Animação' (singular da Navbar) e 'Animações' (plural da mockData)
    if (selectedCategory === 'Animação' || selectedCategory === 'Animações') {
      return matchesSearch && movie.category === 'Animações';
    }

    return matchesSearch && movie.category === selectedCategory;
  });

  return (
    <div className="home-page min-h-screen bg-zinc-950 text-white relative pb-16">
      {/* Hero Banner Destaque */}
      {selectedCategory === 'Todos' && !searchTerm && featuredMovie && (
        <section className="relative h-[75vh] md:h-[85vh] w-full flex items-end pb-16 px-6 md:px-16 mb-6 overflow-hidden">
          {/* Imagem / Trailer de Fundo do Destaque */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            {/* Imagem de Capa (fica visível antes de carregar o vídeo) */}
            <img
              src={featuredMovie.poster}
              alt={featuredMovie.title}
              width={480}
              height={720}
              {...HIGH_PRIORITY}
              decoding="async"
              className={`w-full h-full object-cover object-center scale-105 transition-opacity duration-1000 ${
                showVideo ? 'opacity-0' : 'opacity-60'
              }`}
            />

            {/* Video do Trailer de Fundo em Loop */}
            {showVideo && heroTrailerUrl && (
              <div className="absolute inset-0 w-full h-full pointer-events-none scale-135 md:scale-125 transition-opacity duration-1000 opacity-70">
                <iframe
                  src={heroTrailerUrl}
                  title={featuredMovie.title}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="w-full h-full border-0 pointer-events-none"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
              </div>
            )}

            {/* Gradiente Escuro para Leitura Perfeita estilo Streaming */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent w-full md:w-3/4 z-10" />
          </div>

          {/* Conteúdo do Destaque */}
          <div className="relative z-20 max-w-2xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-red-600 text-white font-black text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-md shadow-md shadow-red-600/30">
                Destaque
              </span>
              <span className="text-xs text-zinc-300 font-semibold tracking-wider uppercase">
                {featuredMovie.genre}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black mb-3 tracking-tight drop-shadow-lg text-white">
              {featuredMovie.title}
            </h1>

            <p className="text-sm md:text-base text-zinc-200 leading-relaxed line-clamp-3 md:line-clamp-4 max-w-xl mb-6 text-shadow-sm font-medium">
              {featuredMovie.description}
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenMovie(featuredMovie.id)}
                className="bg-white hover:bg-zinc-200 text-black font-bold px-7 py-3 rounded-xl flex items-center gap-2 text-sm md:text-base transition-all transform hover:scale-105 shadow-lg cursor-pointer"
              >
                <Play size={20} className="fill-current" /> Assistir
              </button>
              <button
                type="button"
                onClick={() => onOpenMovie(featuredMovie.id)}
                className="bg-zinc-800/80 hover:bg-zinc-700/90 text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-2 text-sm md:text-base backdrop-blur-md border border-zinc-700/50 transition-all transform hover:scale-105 cursor-pointer"
              >
                <Info size={20} /> Mais detalhes
              </button>
            </div>
          </div>

          {/* Botão de Controle de Som do Trailer */}
          {showVideo && (
            <div className="absolute right-6 md:right-12 bottom-16 z-20">
              <button
                type="button"
                onClick={() => setIsMuted(!isMuted)}
                className="bg-zinc-900/80 hover:bg-zinc-800 text-white p-3 rounded-full backdrop-blur-md border border-zinc-700/60 transition-transform hover:scale-110 cursor-pointer shadow-xl"
                aria-label={isMuted ? 'Ativar som' : 'Desativar som'}
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
            </div>
          )}
        </section>
      )}

      {/* Grid quando selecionada uma categoria ou termo de busca */}
      <main className={`px-6 md:px-12 ${selectedCategory !== 'Todos' || searchTerm ? 'pt-28' : ''}`}>
        {selectedCategory !== 'Todos' || searchTerm ? (
          <div>
            <h2 className="text-2xl font-bold mb-6">
              {searchTerm ? `Resultados para "${searchTerm}"` : selectedCategory}
            </h2>

            {filteredMovies.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {filteredMovies.map((movie) => {
                  const isImage = movie.poster.startsWith('/') || movie.poster.startsWith('http');
                  const accentColor = movie.accent || '#18181b';

                  return (
                    <button
                      key={movie.id}
                      type="button"
                      onClick={() => onOpenMovie(movie.id)}
                      className="group text-left cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-red-500 rounded-2xl flex flex-col w-full h-full"
                    >
                      <div
                        className="relative w-full aspect-[365/547] overflow-hidden rounded-2xl bg-zinc-900 shadow-xl transition-transform duration-300 group-hover:scale-105 group-hover:shadow-red-600/20 shrink-0"
                        style={{
                          background: `linear-gradient(145deg, ${accentColor} 0%, #09090b 74%)`,
                        }}
                      >
                        {isImage ? (
                          <img
                            src={movie.poster}
                            alt={movie.title}
                            width={220}
                            height={330}
                            decoding="async"
                            className="absolute inset-0 w-full h-full object-cover block transition-transform duration-500 group-hover:scale-110"
                            loading="lazy"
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
                })}
              </div>
            ) : (
              <p className="text-zinc-500 text-sm my-12 text-center">
                Nenhum título encontrado para esta categoria.
              </p>
            )}
          </div>
        ) : (
          categoryRows.map((row) => {
            const rowMovies = row.ids
              .map((id) => movies.find((m) => m.id === id))
              .filter((m): m is typeof movies[0] => Boolean(m));

            return (
              <MovieRow
                key={row.title}
                title={row.title}
                movies={rowMovies}
                onOpen={onOpenMovie}
                onSeeAll={(title) => onCategory(title)}
              />
            );
          })
        )}
      </main>
    </div>
  );
}