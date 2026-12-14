import { useCallback, useMemo, useState } from 'react';
import { movies } from '@/lib/mockData';
import { useAuth } from '@/hooks/useAuth';
import { Navbar } from '@/components/Navbar';
import { Sidebar } from '@/components/Sidebar';
import { Footer } from '@/components/Footer';
import { Abertura } from '@/pages/Abertura';
import { WelcomePage } from '@/pages/WelcomePage';
import { AuthPage } from '@/pages/AuthPage';
import { ProfilesPage } from '@/pages/Perfis';
import { Home } from '@/pages/Home';
import { CatalogPage } from '@/pages/Catalogo';
import { WatchPage } from '@/pages/Assitir';

function App() {
  const auth = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeProfile = auth.profileList.find((profile) => profile.id === auth.selectedProfile);
  const selectedMovie = useMemo(
    () => movies.find((movie) => movie.id === auth.selectedMovieId) ?? movies[0],
    [auth.selectedMovieId]
  );

  const { setSelectedMovieId, setCurrentScreen } = auth;

  const openMovie = useCallback(
    (id: string) => {
      setSelectedMovieId(id);
      setCurrentScreen('watch');
    },
    [setSelectedMovieId, setCurrentScreen]
  );

  const handleSplashFinish = useCallback(() => setCurrentScreen('welcome'), [setCurrentScreen]);

  // 1. Tela de Abertura / Splash Screen
  if (auth.currentScreen === 'splash') {
    return <Abertura onFinish={handleSplashFinish} />;
  }

  // 2. Tela de Boas-Vindas
  if (auth.currentScreen === 'welcome') {
    return (
      <div className="flex flex-col min-h-screen justify-between bg-zinc-950">
        <WelcomePage
          onLogin={() => auth.setCurrentScreen('login')}
          onRegister={() => auth.setCurrentScreen('register')}
        />
        <Footer />
      </div>
    );
  }

  // 3. Telas de Autenticação (Login e Cadastro)
  if (auth.currentScreen === 'login' || auth.currentScreen === 'register') {
    return (
      <div className="flex flex-col min-h-screen justify-between bg-zinc-950">
        <AuthPage
          mode={auth.currentScreen}
          onSuccess={() => auth.setCurrentScreen('profiles')}
          onSwitchMode={(mode) => auth.setCurrentScreen(mode)}
          onBack={() => auth.setCurrentScreen('welcome')}
        />
        <Footer />
      </div>
    );
  }

  // 4. Tela de Seleção de Perfis
  if (auth.currentScreen === 'profiles') {
    return (
      <div className="flex flex-col min-h-screen justify-between bg-zinc-950">
        <ProfilesPage
          profiles={auth.profileList}
          onProfilesChange={auth.setProfileList}
          onSelect={(id) => {
            auth.setSelectedProfile(id);
            auth.setCurrentScreen('home');
          }}
        />
        <Footer />
      </div>
    );
  }

  // 5. Aplicação Principal (Navbar + Conteúdo Principal + Footer)
  return (
    <div className="app-shell flex flex-col min-h-screen bg-zinc-950 text-white">
      <Navbar
        profile={activeProfile}
        searchTerm={auth.searchTerm}
        onSearch={auth.setSearchTerm}
        onMenu={() => setSidebarOpen(true)}
        onHome={() => {
          auth.setActiveCategory('Todos');
          auth.setCurrentScreen('home');
        }}
        onSelectCategory={(category) => {
          auth.setActiveCategory(category);
          auth.setCurrentScreen('home');
        }}
      />

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNavigate={(screen) => auth.setCurrentScreen(screen)}
        currentScreen={auth.currentScreen}
        onLogout={() => {
          auth.setSelectedProfile(null);
          auth.setCurrentScreen('welcome');
        }}
      />

      <div className="flex-1">
        {auth.currentScreen === 'home' && (
          <Home
            searchTerm={auth.searchTerm}
            category={auth.activeCategory}
            onCategory={auth.setActiveCategory}
            onOpenMovie={openMovie}
          />
        )}

        {auth.currentScreen === 'catalog' && (
          <CatalogPage
            movies={movies}
            category={auth.activeCategory}
            onCategory={auth.setActiveCategory}
            searchTerm={auth.searchTerm}
            onOpen={openMovie}
          />
        )}

        {auth.currentScreen === 'watch' && (
          <WatchPage movie={selectedMovie} onBack={() => auth.setCurrentScreen('home')} />
        )}
      </div>

      <Footer />
    </div>
  );
}

export default App;