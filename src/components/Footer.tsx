export function Footer() {
  return (
    <footer className="w-full bg-zinc-950/90 border-t border-zinc-800/60 py-4 px-6 md:px-12 flex justify-center items-center text-xs text-zinc-400 font-medium">
      <p>
        &copy; 2026 - Site desenvolvido por{' '}
        <a
          href="https://volpidev.com.br/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 font-bold hover:underline hover:text-red-500 transition-colors"
        >
          Victor Volpi
        </a>
      </p>
    </footer>
  );
}