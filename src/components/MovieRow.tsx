import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import type { Movie } from '@/lib/mockData';
import { MovieCard } from './MovieCard';

interface MovieRowProps {
  title: string;
  movies: Movie[];
  onOpen: (id: string) => void;
  onSeeAll?: (category: string) => void;
}

export function MovieRow({ title, movies, onOpen, onSeeAll }: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollAmount = direction === 'left' ? scrollLeft - clientWidth * 0.75 : scrollLeft + clientWidth * 0.75;
      rowRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="mb-10 relative group/row" role="region" aria-label={title}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">{title}</h2>
        {onSeeAll && (
          <button
            type="button"
            onClick={() => onSeeAll(title)}
            className="text-xs font-semibold text-red-500 hover:text-red-400 transition-colors cursor-pointer"
          >
            Ver tudo
          </button>
        )}
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => handleScroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-black/70 hover:bg-black text-white p-2.5 rounded-r-2xl opacity-0 group-hover/row:opacity-100 group-focus-within/row:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-red-500 transition-opacity duration-300 backdrop-blur-md cursor-pointer border-r border-y border-zinc-800"
          aria-label="Rolar para esquerda"
        >
          <ChevronLeft size={22} />
        </button>

        <div
          ref={rowRef}
          className="flex items-center gap-5 overflow-x-auto scrollbar-hide scroll-smooth py-4 px-1"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {movies.map((movie) => (
            <div key={movie.id} className="min-w-[160px] sm:min-w-[200px] md:min-w-[220px] shrink-0">
              <MovieCard movie={movie} onOpen={onOpen} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => handleScroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-black/70 hover:bg-black text-white p-2.5 rounded-l-2xl opacity-0 group-hover/row:opacity-100 group-focus-within/row:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-red-500 transition-opacity duration-300 backdrop-blur-md cursor-pointer border-l border-y border-zinc-800"
          aria-label="Rolar para direita"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}