import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { useState } from 'react';

interface AuthPageProps {
  mode: 'login' | 'register';
  onBack?: () => void;
  onSuccess?: () => void;
  onSwitchMode?: (mode: 'login' | 'register') => void;
}

export function AuthPage({ mode, onBack, onSuccess, onSwitchMode }: AuthPageProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isRegister = mode === 'register';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSuccess) {
      onSuccess();
    }
  };

  const handleSwitch = () => {
    if (onSwitchMode) {
      onSwitchMode(isRegister ? 'login' : 'register');
    }
  };

  return (
    <main className="auth-page relative min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6">
      {onBack && (
        <button
          type="button"
          className="back-button absolute top-6 left-6 flex items-center gap-2 text-zinc-400 hover:text-white transition-colors cursor-pointer border-0 bg-transparent text-sm font-semibold"
          onClick={onBack}
        >
          <ArrowLeft size={18} /> Voltar
        </button>
      )}

      <div className="auth-brand brand flex items-center gap-2 mb-8">
        <span className="brand-mark bg-red-600 text-white font-black text-xl rounded-xl w-9 h-9 flex items-center justify-center shadow-lg shadow-red-600/40">
          V
        </span>
        <span className="text-2xl font-black tracking-wider text-white">
          VOLPI<span className="text-red-600 font-extrabold ml-0.5">CINE+</span>
        </span>
      </div>

      <div className="auth-panel max-w-md w-full bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
        <div className="auth-heading text-center mb-6">
          <p className="eyebrow text-xs uppercase tracking-widest text-red-500 font-bold mb-1">
            {isRegister ? 'Sua jornada começa aqui' : 'Que bom ver você de novo'}
          </p>
          <h1 className="text-2xl sm:text-3xl font-black mb-2">
            {isRegister ? 'Crie sua conta.' : 'Entre na sua conta.'}
          </h1>
          <p className="text-zinc-400 text-sm font-medium">
            {isRegister
              ? 'Tenha acesso a um mundo de histórias.'
              : 'Continue de onde você parou.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form space-y-4">
          {isRegister && (
            <label className="block text-left space-y-1.5">
              <span className="text-xs font-bold text-zinc-400">Nome completo</span>
              <div className="input-wrap flex items-center gap-3 bg-zinc-950 border border-zinc-800 focus-within:border-red-600 rounded-2xl px-4 py-3 transition-colors">
                <UserRound size={17} className="text-zinc-500" />
                <input
                  id="auth-name"
                  name="name"
                  autoComplete="name"
                  maxLength={80}
                  required
                  placeholder="Como podemos te chamar?"
                  className="w-full bg-transparent text-sm text-white focus:outline-none"
                />
              </div>
            </label>
          )}

          <label className="block text-left space-y-1.5">
            <span className="text-xs font-bold text-zinc-400">E-mail</span>
            <div className="input-wrap flex items-center gap-3 bg-zinc-950 border border-zinc-800 focus-within:border-red-600 rounded-2xl px-4 py-3 transition-colors">
              <Mail size={17} className="text-zinc-500" />
              <input
                id="auth-email"
                name="email"
                autoComplete="email"
                maxLength={254}
                required
                type="email"
                placeholder="voce@email.com"
                className="w-full bg-transparent text-sm text-white focus:outline-none"
              />
            </div>
          </label>

          <label className="block text-left space-y-1.5">
            <span className="text-xs font-bold text-zinc-400">Senha</span>
            <div className="input-wrap flex items-center gap-3 bg-zinc-950 border border-zinc-800 focus-within:border-red-600 rounded-2xl px-4 py-3 transition-colors">
              <LockKeyhole size={17} className="text-zinc-500" />
              <input
                id="auth-password"
                name="password"
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                required
                minLength={6}
                maxLength={128}
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className="w-full bg-transparent text-sm text-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                className="text-zinc-500 hover:text-white transition-colors cursor-pointer border-0 bg-transparent p-0"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>

          {isRegister && (
            <label className="check-row flex items-start gap-2.5 pt-1 text-left cursor-pointer">
              <input
                id="auth-terms"
                name="terms"
                type="checkbox"
                required
                className="mt-1 rounded border-zinc-700 bg-zinc-900 text-red-600 focus:ring-0"
              />
              <span className="text-xs text-zinc-400 leading-tight">
                Eu concordo com os termos de uso e política de privacidade.
              </span>
            </label>
          )}

          <button
            className="button button-primary full w-full bg-white hover:bg-zinc-200 text-black font-bold py-3.5 rounded-2xl text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg mt-2"
            type="submit"
          >
            {isRegister ? 'Criar minha conta' : 'Entrar'} <ArrowRight size={17} />
          </button>
        </form>

        <p className="switch-auth text-center text-xs text-zinc-400 font-medium mt-6">
          {isRegister ? 'Já possui uma conta?' : 'Ainda não possui uma conta?'}{' '}
          <button
            type="button"
            onClick={handleSwitch}
            className="text-white hover:underline font-bold cursor-pointer border-0 bg-transparent ml-1"
          >
            {isRegister ? 'Entrar' : 'Criar conta'}
          </button>
        </p>
      </div>

      <div className="auth-foot mt-8 text-xs text-zinc-400 font-medium">
        Ambiente de demonstração — Cine Volpi+
      </div>
    </main>
  );
}