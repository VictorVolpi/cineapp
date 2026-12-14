const YOUTUBE_ID_PATTERN = /^[\w-]{11}$/;
const YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com',
  'youtu.be',
]);

/**
 * Extrai e valida o ID de um vídeo do YouTube a partir de uma URL
 * (watch?v=, youtu.be/ ou /embed/). Retorna null se a URL for inválida.
 */
export function getYouTubeId(url?: string): string | null {
  if (!url) return null;

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
  if (!YOUTUBE_HOSTS.has(parsed.hostname)) return null;

  let candidate: string | null = null;
  if (parsed.hostname === 'youtu.be') {
    candidate = parsed.pathname.split('/')[1] ?? null;
  } else if (parsed.pathname.startsWith('/embed/')) {
    candidate = parsed.pathname.split('/')[2] ?? null;
  } else if (parsed.pathname === '/watch') {
    candidate = parsed.searchParams.get('v');
  }

  return candidate && YOUTUBE_ID_PATTERN.test(candidate) ? candidate : null;
}

interface EmbedOptions {
  autoplay?: boolean;
  mute?: boolean;
  controls?: boolean;
  loop?: boolean;
}

/**
 * Gera uma URL de embed em youtube-nocookie.com ou null se a URL de origem
 * não for um vídeo válido do YouTube (nunca devolve a URL crua).
 */
export function getYouTubeEmbedUrl(url?: string, options: EmbedOptions = {}): string | null {
  const id = getYouTubeId(url);
  if (!id) return null;

  const { autoplay = true, mute = false, controls = true, loop = false } = options;
  const params = new URLSearchParams({
    autoplay: autoplay ? '1' : '0',
    mute: mute ? '1' : '0',
    controls: controls ? '1' : '0',
    modestbranding: '1',
    rel: '0',
  });
  if (loop) {
    params.set('loop', '1');
    params.set('playlist', id);
  }

  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}
