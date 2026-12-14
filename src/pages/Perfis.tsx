import {
  Camera,
  Check,
  ChevronRight,
  Globe,
  History,
  Lock,
  Pencil,
  Plus,
  Settings,
  Shield,
  Sparkles,
  Subtitles,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import type { Profile } from '@/lib/mockData';
import { defaultAvatars } from '@/lib/mockData';

interface ProfilesPageProps {
  profiles: Profile[];
  onProfilesChange: Dispatch<SetStateAction<Profile[]>>;
  onSelect: (id: string) => void;
}

export function ProfilesPage({ profiles: profileList, onProfilesChange: setProfileList, onSelect }: ProfilesPageProps) {
  const [isManaging, setIsManaging] = useState(false);

  // Modais
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);
  const [settingsProfile, setSettingsProfile] = useState<Profile | null>(null);

  // Campos do formulário
  const [profileName, setProfileName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('');
  const [isKidProfile, setIsKidProfile] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#ef4444');

  const availableColors = [
    '#ef4444',
    '#f97316',
    '#0ea5e9',
    '#eab308',
    '#8b5cf6',
    '#10b981',
    '#ec4899',
  ];

  const handleOpenAdd = () => {
    setProfileName('');
    setSelectedAvatar('/perfil/avatar-1.svg');
    setIsKidProfile(false);
    setSelectedColor('#ef4444');
    setEditingProfile(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (profile: Profile) => {
    setEditingProfile(profile);
    setProfileName(profile.name);
    setSelectedAvatar(profile.avatar);
    setSelectedColor(profile.color);
    setIsKidProfile(
      profile.name.toLowerCase().includes('kids') ||
        profile.name.toLowerCase().includes('criança')
    );
    setIsAddModalOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName.trim()) return;

    const avatarValue =
      selectedAvatar ||
      profileName
        .trim()
        .split(' ')
        .map((word) => word[0])
        .join('')
        .substring(0, 2)
        .toUpperCase();

    if (editingProfile) {
      setProfileList((prev) =>
        prev.map((p) =>
          p.id === editingProfile.id
            ? {
                ...p,
                name: profileName,
                color: selectedColor,
                avatar: avatarValue,
              }
            : p
        )
      );
    } else {
      const newProfile: Profile = {
        id: `profile-${Date.now()}`,
        name: profileName,
        avatar: avatarValue,
        color: selectedColor,
      };
      setProfileList((prev) => [...prev, newProfile]);
    }

    setIsAddModalOpen(false);
  };

  const handleDeleteProfile = (id: string) => {
    setProfileList((prev) => prev.filter((p) => p.id !== id));
    setIsAddModalOpen(false);
    setSettingsProfile(null);
  };

  return (
    <main className="profiles-page relative min-h-screen w-full bg-zinc-950 text-white flex flex-col items-center justify-center p-6 md:p-12 selection:bg-red-600 selection:text-white">
      {/* Marca / Topo em Posição Absoluta para não descentralizar o conteúdo */}
      <header className="absolute top-8 left-8 md:top-10 md:left-12 z-20">
        <div className="flex items-center gap-2">
          <span className="bg-red-600 text-white font-black text-xl rounded-xl w-9 h-9 flex items-center justify-center shadow-lg shadow-red-600/40">
            V
          </span>
          <span className="text-2xl font-black tracking-wider text-white">
            VOLPI<span className="text-red-600 font-extrabold ml-0.5">+</span>
          </span>
        </div>
      </header>

      {/* Conteúdo Perfeitamente Centralizado na Tela */}
      <div className="profiles-content text-center max-w-5xl mx-auto w-full flex flex-col items-center justify-center my-auto">
        <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-600/30 px-3.5 py-1 rounded-full text-red-500 text-xs font-bold uppercase tracking-widest mb-4">
          <Sparkles size={14} /> Quem está assistindo?
        </div>

        <h1 className="text-3xl md:text-5xl font-black mb-3 tracking-tight">
          Escolha seu perfil
        </h1>

        <p className="text-zinc-400 text-sm md:text-base mb-12 max-w-md font-medium mx-auto">
          Cada perfil possui recomendações e histórico de visualização personalizados.
        </p>

        {/* Grid dos Perfis Centralizados */}
        <div className="profiles-grid flex flex-wrap justify-center items-center gap-6 md:gap-10 mb-12 w-full">
          {profileList.map((profile) => {
            const isImageUrl =
              profile.avatar.startsWith('/') || profile.avatar.startsWith('http');

            return (
              <div key={profile.id} className="relative group">
                <button
                  type="button"
                  className="profile-card flex flex-col items-center gap-3.5 cursor-pointer focus:outline-none"
                  onClick={() => {
                    if (isManaging) {
                      setSettingsProfile(profile);
                    } else {
                      onSelect(profile.id);
                    }
                  }}
                >
                  <span
                    className="profile-avatar relative w-24 h-24 md:w-32 md:h-32 rounded-3xl overflow-hidden flex items-center justify-center text-2xl font-black shadow-2xl transition-all duration-300 group-hover:scale-105 group-hover:ring-4 ring-white/20"
                    style={{ backgroundColor: profile.color || '#18181b' }}
                  >
                    {isImageUrl ? (
                      <img
                        src={profile.avatar}
                        alt={profile.name}
                        width={96}
                        height={96}
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="drop-shadow-md">{profile.avatar}</span>
                    )}

                    {isManaging && (
                      <div className="absolute inset-0 bg-black/70 flex items-center justify-center backdrop-blur-xs transition-opacity">
                        <div className="bg-zinc-900/90 border border-zinc-700 p-3 rounded-2xl text-white shadow-xl hover:scale-110 transition-transform">
                          <Pencil size={20} />
                        </div>
                      </div>
                    )}
                  </span>
                  <strong className="text-sm md:text-base font-bold text-zinc-300 group-hover:text-white truncate max-w-[130px] transition-colors">
                    {profile.name}
                  </strong>
                </button>
              </div>
            );
          })}

          {/* Botão Adicionar Perfil */}
          <button
            type="button"
            className="profile-card flex flex-col items-center gap-3.5 cursor-pointer focus:outline-none group"
            onClick={handleOpenAdd}
          >
            <span className="profile-avatar profile-add w-24 h-24 md:w-32 md:h-32 rounded-3xl border-2 border-dashed border-zinc-800 hover:border-zinc-500 bg-zinc-900/40 hover:bg-zinc-900/80 flex items-center justify-center text-zinc-500 hover:text-white transition-all duration-300 group-hover:scale-105">
              <Plus size={36} />
            </span>
            <strong className="text-sm md:text-base font-bold text-zinc-500 group-hover:text-zinc-300 transition-colors">
              Adicionar
            </strong>
          </button>
        </div>

        {/* Botão Gerenciar Perfis */}
        <button
          type="button"
          className={`manage-profiles inline-flex items-center gap-2 px-7 py-3 rounded-2xl border text-sm font-bold transition-all duration-300 cursor-pointer shadow-lg ${
            isManaging
              ? 'bg-white text-black border-white hover:bg-zinc-200'
              : 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 hover:bg-zinc-800'
          }`}
          onClick={() => setIsManaging(!isManaging)}
        >
          {isManaging ? (
            <>
              <Check size={18} /> Concluído
            </>
          ) : (
            <>
              <Settings size={18} /> Gerenciar perfis
            </>
          )}
        </button>
      </div>

      <footer className="absolute bottom-4 text-xs text-zinc-600 font-medium">
        VOLPI CINE+ · Todos os direitos reservados
      </footer>

      {/* Modal Adicionar/Editar Perfil */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button
              type="button"
              className="absolute top-5 right-5 text-zinc-400 hover:text-white p-1.5 rounded-full hover:bg-zinc-900 transition-colors cursor-pointer border-0 bg-transparent"
              onClick={() => setIsAddModalOpen(false)}
            >
              <X size={20} />
            </button>

            <h2 className="text-2xl font-bold mb-1">
              {editingProfile ? 'Editar perfil' : 'Adicionar perfil'}
            </h2>
            <p className="text-xs text-zinc-400 mb-6 font-medium">
              Escolha uma imagem de perfil e personalize os dados.
            </p>

            <form onSubmit={handleSaveProfile} className="space-y-6 text-left">
              {/* Avatar Selecionado */}
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-2xl overflow-hidden flex items-center justify-center font-black text-xl shrink-0 shadow-lg text-white relative border-2 border-zinc-700"
                  style={{ backgroundColor: selectedColor }}
                >
                  {selectedAvatar.startsWith('/') || selectedAvatar.startsWith('http') ? (
                    <img
                      src={selectedAvatar}
                      alt="Avatar selecionado"
                      width={64}
                      height={64}
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>
                      {profileName ? profileName.substring(0, 2).toUpperCase() : 'V'}
                    </span>
                  )}
                </div>

                <div className="flex-1">
                  <input
                    id="profile-name"
                    name="profileName"
                    type="text"
                    autoComplete="off"
                    maxLength={30}
                    aria-label="Nome do perfil"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    placeholder="Nome do perfil"
                    required
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-2xl px-4 py-3.5 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Seletor de Fotos na pasta /perfil/ */}
              <div>
                <p id="avatar-group-label" className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5 mb-3">
                  <Camera size={14} /> Seleção de Foto
                </p>
                <div role="group" aria-labelledby="avatar-group-label" className="grid grid-cols-4 gap-2.5">
                  {defaultAvatars.map((av) => (
                    <button
                      key={av.url}
                      type="button"
                      onClick={() => setSelectedAvatar(av.url)}
                      className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                        selectedAvatar === av.url
                          ? 'border-red-600 scale-105 shadow-lg shadow-red-600/30'
                          : 'border-zinc-800 hover:border-zinc-600 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={av.url}
                        alt={av.name}
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setSelectedAvatar('')}
                    className={`relative aspect-square rounded-2xl border-2 flex items-center justify-center font-bold text-xs transition-all cursor-pointer ${
                      !selectedAvatar ||
                      (!selectedAvatar.startsWith('/') &&
                        !selectedAvatar.startsWith('http'))
                        ? 'border-red-600 bg-zinc-800 text-white'
                        : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                    }`}
                  >
                    Inicial
                  </button>
                </div>
              </div>

              {/* Seletor de Cores */}
              <div>
                <p id="color-group-label" className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-3">
                  Cor do fundo
                </p>
                <div role="group" aria-labelledby="color-group-label" className="flex gap-2.5 flex-wrap">
                  {availableColors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`w-8 h-8 rounded-xl border-2 transition-transform cursor-pointer ${
                        selectedColor === color
                          ? 'border-white scale-110 shadow-lg'
                          : 'border-transparent hover:scale-105 opacity-80'
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setSelectedColor(color)}
                    />
                  ))}
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-white">Perfil Infantil</p>
                  <p className="text-xs text-zinc-400 mt-0.5 font-medium">
                    Exibe apenas títulos recomendados para crianças
                  </p>
                </div>
                <button
                  type="button"
                  className={`w-12 h-6 rounded-full p-1 transition-colors relative cursor-pointer border-0 ${
                    isKidProfile ? 'bg-red-600' : 'bg-zinc-800'
                  }`}
                  onClick={() => setIsKidProfile(!isKidProfile)}
                >
                  <div
                    className={`w-4 h-4 bg-white rounded-full transition-transform shadow-md ${
                      isKidProfile ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  type="submit"
                  className="w-full bg-white hover:bg-zinc-200 text-black font-bold py-3.5 rounded-2xl text-sm transition-all cursor-pointer shadow-lg"
                >
                  Salvar
                </button>

                <button
                  type="button"
                  className="w-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-semibold py-3.5 rounded-2xl text-sm transition-colors cursor-pointer border-0"
                  onClick={() => setIsAddModalOpen(false)}
                >
                  Cancelar
                </button>

                {editingProfile && (
                  <button
                    type="button"
                    className="w-full text-red-500 hover:text-red-400 font-bold py-2 text-xs flex items-center justify-center gap-1.5 transition-colors mt-2 cursor-pointer border-0 bg-transparent"
                    onClick={() => handleDeleteProfile(editingProfile.id)}
                  >
                    <Trash2 size={14} /> Excluir este perfil
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Gerenciar Perfil e Preferências */}
      {settingsProfile && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl my-8 animate-in fade-in zoom-in-95 duration-200 text-left">
            <button
              type="button"
              className="absolute top-5 right-5 text-zinc-400 hover:text-white p-1.5 rounded-full hover:bg-zinc-900 transition-colors cursor-pointer border-0 bg-transparent"
              onClick={() => setSettingsProfile(null)}
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-bold mb-6">Ajustes do perfil</h2>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 mb-6 space-y-3">
              <button
                type="button"
                className="w-full flex items-center justify-between text-left group cursor-pointer bg-transparent border-0"
                onClick={() => {
                  const p = settingsProfile;
                  setSettingsProfile(null);
                  handleOpenEdit(p);
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm text-white shadow-md overflow-hidden"
                    style={{ backgroundColor: settingsProfile.color }}
                  >
                    {settingsProfile.avatar.startsWith('/') ||
                    settingsProfile.avatar.startsWith('http') ? (
                      <img
                        src={settingsProfile.avatar}
                        alt={settingsProfile.name}
                        width={64}
                        height={64}
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>{settingsProfile.avatar}</span>
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-white group-hover:text-red-500 transition-colors">
                      {settingsProfile.name}
                    </p>
                    <p className="text-xs text-zinc-400 font-medium">
                      Editar dados e foto de perfil
                    </p>
                  </div>
                </div>
                <ChevronRight
                  size={18}
                  className="text-zinc-500 group-hover:text-white transition-colors"
                />
              </button>

              <hr className="border-zinc-800" />

              <div className="flex items-center justify-between cursor-pointer py-1">
                <div className="flex items-center gap-3">
                  <Lock size={18} className="text-zinc-400 ml-1" />
                  <div>
                    <p className="font-bold text-sm text-white">Bloqueio de PIN</p>
                    <p className="text-xs text-zinc-400 font-medium">
                      Proteger acesso a este perfil
                    </p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-zinc-500" />
              </div>
            </div>

            <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 px-1">
              Preferências de exibição
            </p>
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl divide-y divide-zinc-800 mb-6 text-sm">
              <div className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-zinc-800/50 transition-colors rounded-t-2xl">
                <div className="flex items-center gap-3">
                  <Globe size={18} className="text-zinc-400" />
                  <div>
                    <p className="font-semibold text-white">Idioma e dublagem</p>
                    <p className="text-xs text-zinc-400 font-medium">
                      Português (Brasil)
                    </p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-zinc-500" />
              </div>

              <div className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-zinc-800/50 transition-colors">
                <div className="flex items-center gap-3">
                  <Shield size={18} className="text-zinc-400" />
                  <div>
                    <p className="font-semibold text-white">Controles parentais</p>
                    <p className="text-xs text-zinc-400 font-medium">
                      Classificação até 18 anos
                    </p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-zinc-500" />
              </div>

              <div className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-zinc-800/50 transition-colors">
                <div className="flex items-center gap-3">
                  <Subtitles size={18} className="text-zinc-400" />
                  <div>
                    <p className="font-semibold text-white">Legendas</p>
                    <p className="text-xs text-zinc-400 font-medium">
                      Personalizar estilo de fonte
                    </p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-zinc-500" />
              </div>

              <div className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-zinc-800/50 transition-colors">
                <div className="flex items-center gap-3">
                  <Volume2 size={18} className="text-zinc-400" />
                  <div>
                    <p className="font-semibold text-white">Reprodução automática</p>
                    <p className="text-xs text-zinc-400 font-medium">
                      Ativada para o próximo episódio
                    </p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-zinc-500" />
              </div>

              <div className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-zinc-800/50 transition-colors rounded-b-2xl">
                <div className="flex items-center gap-3">
                  <History size={18} className="text-zinc-400" />
                  <div>
                    <p className="font-semibold text-white">Histórico e avaliações</p>
                    <p className="text-xs text-zinc-400 font-medium">
                      Gerenciar títulos assistidos
                    </p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-zinc-500" />
              </div>
            </div>

            <button
              type="button"
              className="w-full border border-red-600/30 hover:border-red-600 bg-red-600/10 hover:bg-red-600/20 text-red-500 font-bold py-3.5 rounded-2xl text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              onClick={() => handleDeleteProfile(settingsProfile.id)}
            >
              <Trash2 size={18} /> Excluir este perfil
            </button>
          </div>
        </div>
      )}
    </main>
  );
}