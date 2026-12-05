// Tailwind (CDN) só com os tokens do padrão (padrao.css): a paleta, os tamanhos e os raios padrão ficam fora.
// Carregar depois de https://cdn.tailwindcss.com.
(function () {
  const v = (nome) => `var(--${nome})`;
  const cores = ['fundo', 'barra', 'superficie', 'suave', 'texto', 'texto-2', 'texto-sub', 'borda', 'borda-forte', 'borda-card',
    'primaria', 'primaria-forte', 'primaria-suave', 'primaria-linha', 'sobre-primaria', 'destaque', 'selo', 'selo-suave',
    'sobre-selo-suave', 'selo-neutro', 'sobre-destaque', 'sobre-destaque-2', 'serie-1', 'serie-2', 'serie-3', 'serie-4',
    'categoria-1', 'categoria-2', 'categoria-3', 'trilho', 'ok', 'ok-suave', 'alerta', 'alerta-suave', 'erro', 'erro-suave', 'foco'];
  tailwind.config = {
    theme: {
      colors: { transparent: 'transparent', current: 'currentColor', ...Object.fromEntries(cores.map((c) => [c, v(c)])) },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        micro: [v('tam-micro'), '1.45'],
        apoio: [v('tam-apoio'), '1.5'],
        corpo: [v('tam-corpo'), '1.5'],
        campo: [v('tam-campo'), '1.4'],
        chamada: [v('tam-chamada'), '1.35'],
        subtitulo: [v('tam-subtitulo'), '1.4'],
        titulo: [v('tam-titulo'), '1.2'],
        'numero-chave': [v('tam-numero-chave'), '1.15'],
        'titulo-pagina': [v('tam-titulo-pagina'), '1.15'],
        unidade: v('tam-unidade'),
      },
      borderRadius: { none: '0', marca: '4px', controle: '8px', card: '12px', folha: '24px', full: '9999px' },
      boxShadow: { none: 'none', camada: v('sombra-camada') },
      extend: {
        spacing: {
          'controle-pequeno': v('controle-pequeno'),
          controle: v('controle'),
          'controle-cta': v('controle-cta'),
          'controle-x': v('controle-px'),
          'controle-cta-x': v('controle-cta-px'),
          margem: v('margem-tela'),
        },
      },
    },
  };
})();

// Tema: claro por padrão; o botão de tema grava a escolha e aplica data-tema no <html>.
window.temaAtual = () => (document.documentElement.getAttribute('data-tema') === 'escuro' ? 'escuro' : 'claro');
window.definirTema = (tema) => {
  document.documentElement.setAttribute('data-tema', tema);
  try { localStorage.setItem('tema', tema); } catch (e) { /* sem armazenamento */ }
};
