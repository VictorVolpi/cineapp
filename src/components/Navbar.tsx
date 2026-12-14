import { Bell, ChevronDown, Search, UserRound, Film, Sparkles, CheckCheck } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import type { Profile } from '@/lib/mockData';

interface NavbarProps {
  profile: Profile | undefined;
  searchTerm: string;
  onSearch: (value: string) => void;
  onMenu: () => void;
  onHome: () => void;
  onSelectCategory?: (category: string) => void;
}

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
  type: 'release' | 'recommendation' | 'reminder';
}

export function Navbar({
  profile,
  searchTerm,
  onSearch,
  onMenu,
  onHome,
  onSelectCategory,
}: NavbarProps) {
  const [activeTab, setActiveTab] = useState('Início');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isImageUrl = profile?.avatar?.startsWith('/') || profile?.avatar?.startsWith('http');

  // Lembretes / Notificações Estáticas (8 itens)
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: '1',
      title: 'Mufasa: O Rei Leão',
      message: 'Novo trailer oficial já está disponível no catálogo!',
      time: 'Há 10 min',
      unread: true,
      type: 'release',
    },
    {
      id: '2',
      title: 'Stranger Things 5',
      message: 'Lembrete: A nova temporada chega em breve na sua lista.',
      time: 'Há 1 hora',
      unread: true,
      type: 'reminder',
    },
    {
      id: '3',
      title: 'Jujutsu Kaisen',
      message: 'Novos episódios adicionados em Animes!',
      time: 'Há 3 horas',
      unread: true,
      type: 'release',
    },
    {
      id: '4',
      title: 'Renascer',
      message: 'Confira os momentos marcantes dos últimos capítulos.',
      time: 'Há 5 horas',
      unread: true,
      type: 'recommendation',
    },
    {
      id: '5',
      title: 'Tá Chovendo Hambúrguer',
      message: 'Assista ao filme em destaque no banner principal!',
      time: 'Ontem',
      unread: true,
      type: 'recommendation',
    },
    {
      id: '6',
      title: 'John Wick: De Volta ao Jogo',
      message: 'Lembrete: Filme adicionado aos Favoritos.',
      time: 'Há 2 dias',
      unread: true,
      type: 'reminder',
    },
    {
      id: '7',
      title: 'Os Dez Mandamentos',
      message: 'Sucesso das novelas bíblicas disponível agora.',
      time: 'Há 3 dias',
      unread: true,
      type: 'release',
    },
    {
      id: '8',
      title: 'Sintonia',
      message: 'Nova temporada confirmada no Volpi Cine+.',
      time: 'Há 4 dias',
      unread: true,
      type: 'release',
    },
  ]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  // Fecha o dropdown de notificações se clicar fora dele
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    'Início',
    'Séries',
    'Filmes',
    'Animes',
    'Novelas',
    'Animação',
    'Minha Lista',
  ];

  const handleTabClick = (item: string) => {
    setActiveTab(item);
    if (item === 'Início') {
      onHome();
      onSelectCategory?.('Todos');
    } else {
      onSelectCategory?.(item);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-3 bg-black/90 backdrop-blur-md border-b border-zinc-800/50">
      <div className="flex items-center gap-8">
        {/* Logo VOLPI CINE+ */}
        <button
          type="button"
          className="flex items-center gap-2 cursor-pointer text-left focus:outline-hidden bg-transparent border-0 p-0"
          onClick={() => handleTabClick('Início')}
        >
          <span className="bg-red-600 text-white font-black text-xl rounded-md w-8 h-8 flex items-center justify-center shadow-md shadow-red-600/40">
            V
          </span>
          <span className="text-xl font-black tracking-wider text-white">
            VOLPI<span className="text-red-600 font-extrabold ml-0.5">+</span>
          </span>
        </button>

        {/* Menu de Navegação Limpo */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeTab === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => handleTabClick(item)}
                className={`px-4 py-1.5 rounded-full transition-all duration-200 text-xs md:text-sm cursor-pointer border-0 ${
                  isActive
                    ? 'bg-zinc-800 text-white font-bold shadow-xs'
                    : 'bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Lado Direito: Busca, Notificação e Perfil */}
      <div className="flex items-center gap-5">
        {/* Busca Expansível */}
        <div className="relative flex items-center">
          <button
            type="button"
            className="text-zinc-300 hover:text-white p-1 transition-colors cursor-pointer bg-transparent border-0"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            aria-label="Buscar"
          >
            <Search size={20} />
          </button>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Títulos, gêneros..."
            className={`transition-all duration-300 ease-in-out bg-zinc-900 border border-zinc-700 text-white text-xs rounded-full px-4 py-1.5 focus:outline-hidden focus:border-red-600 ${
              isSearchOpen || searchTerm
                ? 'w-48 sm:w-64 opacity-100 ml-2'
                : 'w-0 opacity-0 pointer-events-none border-transparent p-0'
            }`}
          />
        </div>

        {/* Notificações com Badge e Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            className="relative text-zinc-300 hover:text-white p-1 transition-colors flex items-center justify-center cursor-pointer bg-transparent border-0"
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            aria-label="Notificações"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black rounded-full w-4 h-4 flex items-center justify-center border-2 border-black">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Menu Dropdown de Notificações */}
          {isNotificationsOpen && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900/80">
                <div className="flex items-center gap-2">
                  <Bell size={16} className="text-red-500" />
                  <span className="font-bold text-sm text-white">Notificações e Lembretes</span>
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllAsRead}
                    className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer bg-transparent border-0"
                  >
                    <CheckCheck size={13} /> Marcar como lidas
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-zinc-800/60">
                {notifications.map((item) => (
                  <div
                    key={item.id}
                    className={`p-3.5 transition-colors flex gap-3 items-start ${
                      item.unread ? 'bg-zinc-800/40 hover:bg-zinc-800/70' : 'hover:bg-zinc-800/20'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0 p-2 rounded-lg bg-zinc-800 text-red-500">
                      {item.type === 'release' ? (
                        <Film size={16} />
                      ) : item.type === 'reminder' ? (
                        <Bell size={16} />
                      ) : (
                        <Sparkles size={16} />
                      )}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between">
                        <strong className="text-xs font-bold text-white block truncate">
                          {item.title}
                        </strong>
                        <span className="text-[10px] text-zinc-500 shrink-0 ml-2">{item.time}</span>
                      </div>
                      <p className="text-xs text-zinc-300 mt-0.5 line-clamp-2 leading-relaxed">
                        {item.message}
                      </p>
                    </div>
                    {item.unread && (
                      <span className="w-2 h-2 rounded-full bg-red-600 shrink-0 mt-1.5" />
                    )}
                  </div>
                ))}
              </div>

              <div className="p-2.5 text-center bg-zinc-950 border-t border-zinc-800">
                <span className="text-[11px] text-zinc-500 font-medium">
                  Você está em dia com todos os lançamentos
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Perfil do Usuário */}
        <button
          type="button"
          className="flex items-center gap-2 group cursor-pointer focus:outline-hidden bg-transparent border-0 p-0"
          onClick={onMenu}
          aria-label="Menu de perfil"
        >
          <div
            className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center text-xs font-bold text-white shadow-md transition-transform duration-200 group-hover:scale-105"
            style={{ backgroundColor: profile?.color ?? '#ef4444' }}
          >
            {profile?.avatar ? (
              isImageUrl ? (
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  width={32}
                  height={32}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{profile.avatar}</span>
              )
            ) : (
              <UserRound size={16} />
            )}
          </div>
          <ChevronDown
            size={14}
            className="text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:rotate-180"
          />
        </button>
      </div>
    </header>
  );
}