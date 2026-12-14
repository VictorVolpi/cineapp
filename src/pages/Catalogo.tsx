import { SearchX, Play, Plus } from 'lucide-react';
import type { Movie } from '@/lib/mockData';

interface CatalogPageProps {
  movies: Movie[];
  category: string;
  onCategory: (category: string) => void;
  searchTerm: string;
  onOpen: (id: string) => void;
}

export function CatalogPage({
  movies,
  category,
  onCategory,
  searchTerm,
  onOpen,
}: CatalogPageProps) {
  const filters = ['Todos', 'Séries', 'Filmes', 'Animes', 'Novelas', 'Animações'];

  const visible = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    if (category === 'Todos' || category === 'Início') {
      return matchesSearch;
    }

    if (category === 'Bombando') {
      return matchesSearch && movie.year >= 2023;
    }

    if (category === 'Minha Lista') {
      return matchesSearch && movie.featured;
    }

    if (category === 'Animações' || category === 'Animação') {
      return matchesSearch && movie.category === 'Animações';
    }

    return matchesSearch && movie.category === category;
  });

  return (
    <main className="catalog-page pt-24 px-6 md:px-12 min-h-screen bg-zinc-950 text-white pb-16">
      <div className="page-heading flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="eyebrow text-xs font-bold uppercase tracking-widest text-red-600 mb-1">
            Explore sem pressa
          </p>
          <h1 className="text-3xl md:text-5xl font-black">Catálogo VOLPI CINE+</h1>
          <p className="text-zinc-400 text-sm mt-2">
            Encontre sua próxima história favorita entre filmes, séries, animes, novelas e animações.
          </p>
        </div>
        <div className="catalog-count text-xs font-medium text-zinc-400 bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-full self-start md:self-auto">
          <strong className="text-white font-bold">{visible.length}</strong>
          <span> títulos encontrados</span>
        </div>
      </div>

      <div className="filter-bar flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        {filters.map((filter) => {
          const isActive =
            category === filter ||
            (filter === 'Animações' && category === 'Animação');

          return (
            <button
              key={filter}
              type="button"
              className={`px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                isActive
                  ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-600/30'
                  : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-600 hover:text-white'
              }`}
              onClick={() => onCategory(filter)}
              aria-pressed={isActive}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {visible.length > 0 ? (
        <div className="catalog-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 items-start">
          {visible.map((movie) => {
            const isImage = movie.poster.startsWith('/') || movie.poster.startsWith('http');
            const accentColor = movie.accent || '#18181b';

            return (
              <button
                key={movie.id}
                type="button"
                onClick={() => onOpen(movie.id)}
                className="group text-left cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-red-500 rounded-2xl flex flex-col w-full h-full"
              >
                {/* Pôster Rígido: Proporção Padronizada para Todos os Filmes */}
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

                  {/* Gradiente e Ações do Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="w-9 h-9 bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-500 transition-colors">
                      <Play size={15} className="fill-current ml-0.5" />
                    </span>
                    <span className="w-9 h-9 bg-zinc-900/80 border border-zinc-700 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-zinc-800 transition-colors backdrop-blur-xs">
                      <Plus size={15} />
                    </span>
                  </div>
                </div>

                {/* Título e Info abaixo do Card */}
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
        <div className="empty-state flex flex-col items-center justify-center py-20 text-center">
          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-500 mb-4">
            <SearchX size={32} />
          </div>
          <h2 className="text-xl font-bold mb-1">Nenhum título encontrado</h2>
          <p className="text-sm text-zinc-400">
            Tente mudar o termo da sua busca ou selecionar outra categoria.
          </p>
        </div>
      )}
    </main>
  );
}