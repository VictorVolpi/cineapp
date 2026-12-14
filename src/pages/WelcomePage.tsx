import { ArrowRight, Play, Star } from 'lucide-react';

interface WelcomePageProps {
  onLogin: () => void;
  onRegister: () => void;
}

// React 18 ainda não reconhece fetchPriority; o atributo HTML em minúsculas funciona
const HIGH_PRIORITY = { fetchpriority: 'high' } as Record<string, string>;

export function WelcomePage({ onLogin, onRegister }: WelcomePageProps) {
  return (
    <main className="relative min-h-screen w-full bg-zinc-950 text-white flex flex-col justify-between overflow-hidden selection:bg-red-600 selection:text-white">
      {/* Imagem de Fundo de Cenário de Cinema */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-zinc-950/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/80 z-10" />
        <img
          src="/welcome/hero.webp"
          alt=""
          width={1280}
          height={853}
          decoding="async"
          {...HIGH_PRIORITY}
          className="w-full h-full object-cover opacity-30 filter blur-sm scale-105"
        />
      </div>

      {/* Bar de Navegação da Landing */}
      <header className="relative z-20 w-full px-6 md:px-12 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="bg-red-600 text-white font-black text-xl rounded-xl w-9 h-9 flex items-center justify-center shadow-lg shadow-red-600/50">
            V
          </span>
          <span className="text-2xl font-black tracking-wider text-white">
            VOLPI<span className="text-red-600 font-extrabold ml-0.5">CINE+</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onLogin}
          className="bg-zinc-900/80 hover:bg-zinc-800 text-white text-xs md:text-sm font-bold px-5 py-2.5 rounded-xl border border-zinc-700/80 backdrop-blur-md transition-all cursor-pointer shadow-lg"
        >
          Entrar
        </button>
      </header>

      {/* Conteúdo Principal */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 py-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
        
        {/* Esquerda: Leque de Cartões 3D com Imagens Locais */}
        <div className="lg:col-span-7 relative flex items-center justify-center min-h-[380px] sm:min-h-[480px]">
          {/* Brilho Vermelho Neon ao Fundo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-600/30 rounded-full blur-[120px] pointer-events-none" />

          {/* Container do Leque */}
          <div className="relative w-full max-w-lg flex items-center justify-center">
            
            {/* Poster 1 - Principal (Até o Último Homem) */}
            <div className="relative z-30 w-52 sm:w-64 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-red-500/80 -rotate-6 transition-all duration-500 hover:scale-105 hover:rotate-0 hover:z-40 shadow-red-600/30">
              <img
                src="/filmes/ultimo_homem.webp"
                alt="Até o Último Homem"
                width={365}
                height={547}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Poster 2 - Centro (Suits) */}
            <div className="absolute left-[42%] z-20 w-44 sm:w-56 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-zinc-700/80 rotate-6 translate-y-3 transition-all duration-500 hover:scale-105 hover:rotate-0 hover:z-40">
              <img
                src="/series/suits.webp"
                alt="Suits"
                width={365}
                height={547}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Poster 3 - Fundo (Naruto Shippuden) */}
            <div className="absolute left-[62%] z-10 w-36 sm:w-48 aspect-[2/3] rounded-2xl overflow-hidden shadow-xl border border-zinc-800 rotate-12 translate-y-6 opacity-85 hidden sm:block">
              <img
                src="/animes/naruto_shippuden.webp"
                alt="Naruto Shippuden"
                loading="lazy"
                width={365}
                height={547}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Tags Flutuantes */}
            <div className="absolute -top-4 right-8 z-40 bg-zinc-900/90 border border-zinc-700/80 px-3.5 py-1.5 rounded-full text-xs font-bold text-white shadow-xl backdrop-blur-md flex items-center gap-1.5">
              <Star size={14} className="text-yellow-500 fill-yellow-500" />
              <span>4.9 / 5</span>
            </div>

            <div className="absolute -bottom-4 left-4 z-40 bg-zinc-900/90 border border-zinc-700/80 px-4 py-2 rounded-2xl text-xs font-bold text-zinc-300 shadow-xl backdrop-blur-md">
              + 2.000 títulos
            </div>
          </div>
        </div>

        {/* Direita: Textos e Chamada para Ação */}
        <div className="lg:col-span-5 flex flex-col items-start text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-xs font-bold uppercase tracking-widest">
            O MELHOR DO ENTRETENIMENTO
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] text-white">
            Histórias que <br />
            <span className="text-red-600 underline decoration-red-600/40 decoration-wavy">ficam</span> com você.
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg font-medium leading-relaxed max-w-md">
            Descubra filmes e séries que vão morar na sua cabeça. Tudo em um só lugar, do seu jeito.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full pt-2">
            <button
              type="button"
              onClick={onRegister}
              className="bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 rounded-2xl text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-red-600/30 hover:scale-105 cursor-pointer"
            >
              Começar agora <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={onLogin}
              className="bg-zinc-900/90 hover:bg-zinc-800 text-white font-bold px-7 py-4 rounded-2xl text-sm border border-zinc-800 transition-all flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md shadow-lg"
            >
              <Play size={16} className="fill-current text-red-500" /> Já tenho uma conta
            </button>
          </div>

          <p className="text-xs font-medium text-zinc-500 pt-2">
            Cancele quando quiser · Sem compromisso
          </p>
        </div>

      </div>
    </main>
  );
}