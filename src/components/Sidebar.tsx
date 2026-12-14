import {
  BookOpen,
  Clapperboard,
  Crown,
  Home,
  LogOut,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (screen: 'home' | 'catalog' | 'profiles') => void;
  onLogout: () => void;
  currentScreen?: 'home' | 'catalog' | 'profiles' | string;
}

export function Sidebar({
  open,
  onClose,
  onNavigate,
  onLogout,
  currentScreen = 'home',
}: SidebarProps) {
  return (
    <>
      {/* Overlay Escuro / Backdrop com z-index alto */}
      <div
        className={`fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Painel Lateral Drawer com z-index elevado */}
      <aside
        className={`fixed top-0 right-0 z-[100] h-full w-72 sm:w-80 bg-zinc-950 border-l border-zinc-800/80 px-6 pt-6 pb-6 text-white shadow-2xl transition-transform duration-300 ease-in-out flex flex-col justify-between overflow-y-auto ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex-1">
          {/* Topo com Logo e Botão Fechar bem visível */}
          <div className="flex items-center justify-between pb-6 mb-6 border-b border-zinc-800/60">
            <div className="flex items-center gap-2">
              <span className="bg-red-600 text-white font-black text-xl rounded-lg w-8 h-8 flex items-center justify-center shadow-md shadow-red-600/40">
                V
              </span>
              <span className="text-xl font-black tracking-wider text-white">
                VOLPI<span className="text-red-600 font-extrabold ml-0.5">+</span>
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-full transition-colors cursor-pointer border-0 bg-transparent"
              aria-label="Fechar menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navegação */}
          <div className="mb-6">
            <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 mb-2 px-2">
              Navegação
            </p>
            <nav className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  onNavigate('home');
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border-0 ${
                  currentScreen === 'home'
                    ? 'bg-red-600 text-white font-bold shadow-lg shadow-red-600/30'
                    : 'bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/80'
                }`}
              >
                <Home size={18} /> Início
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigate('catalog');
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border-0 ${
                  currentScreen === 'catalog'
                    ? 'bg-red-600 text-white font-bold shadow-lg shadow-red-600/30'
                    : 'bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/80'
                }`}
              >
                <Clapperboard size={18} /> Catálogo Completo
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-zinc-400 hover:text-white hover:bg-zinc-900/80 transition-all cursor-pointer border-0 bg-transparent"
              >
                <BookOpen size={18} /> Minha Lista
              </button>
            </nav>
          </div>

          {/* Conta */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 mb-2 px-2">
              Minha Conta
            </p>
            <nav className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  onNavigate('profiles');
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border-0 ${
                  currentScreen === 'profiles'
                    ? 'bg-zinc-800 text-white font-bold'
                    : 'bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/80'
                }`}
              >
                <Settings size={18} /> Trocar Perfil / Ajustes
              </button>

              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/30 transition-all cursor-pointer border-0 bg-transparent"
              >
                <LogOut size={18} /> Sair da Conta
              </button>
            </nav>
          </div>
        </div>

        {/* Rodapé Premium */}
        <div className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-red-950/40 via-zinc-900 to-zinc-900 border border-red-900/30 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
            <Sparkles size={40} className="text-red-500" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1 text-red-500">
              <Crown size={15} className="fill-current" />
              <span className="text-[11px] font-black uppercase tracking-wider">
                Plano VIP Active
              </span>
            </div>
            <p className="text-xs font-bold text-white">Transmissão em 4K Ultra HD</p>
            <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">
              Acesso ilimitado e sem anúncios em todos os seus dispositivos.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}