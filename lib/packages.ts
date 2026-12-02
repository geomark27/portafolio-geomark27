/**
 * Curated projects shown in the `ls ~/projects` browser.
 *
 * Order = display order (most recent first). `stars` and `status` are fallbacks:
 * when GitHub answers, stars and the latest release tag are refreshed live.
 */
export type PackageSource = {
  id: string;
  name: string;
  lang: string;
  /** owner/name on GitHub. */
  repo: string;
  isPrivate?: boolean;
  /** Fixed status text. When omitted, the status shows the star count. */
  status?: string;
  /** Read the latest release tag from GitHub and show it as the status. */
  showRelease?: { suffix?: string };
  stars?: number;
  summary: string;
  cmdLabel: string;
  cmd: string;
  tags: string[];
  /** Spanish copy. Anything left out falls back to English. */
  es?: {
    status?: string;
    releaseSuffix?: string;
    summary?: string;
    cmdLabel?: string;
    cmd?: string;
    tags?: string[];
  };
};

export type PackageView = {
  id: string;
  name: string;
  lang: string;
  status: string;
  summary: string;
  cmdLabel: string;
  cmd: string;
  tags: string[];
  url: string | null;
  meta: string;
};

export const packages: PackageSource[] = [
  {
    id: 'draco',
    name: 'draco',
    lang: 'Go',
    repo: 'kaelence-01/draco-hq',
    status: 'released · next: v1.0',
    showRelease: { suffix: ' · next: v1.0' },
    summary:
      'Deployment documents from an issue and its commits, sprint QA reports, page export and tech-debt scans. Command mode for CI; visual mode with a / command bar, list-and-detail screens and three themes.',
    cmdLabel: 'install (Linux, macOS, WSL)',
    cmd: 'curl -fsSL https://raw.githubusercontent.com/kaelence-01/draco-hq/main/scripts/install.sh | sh',
    tags: ['Go', 'TUI', 'CLI', 'SHA-256 updates'],
    es: {
      status: 'publicado · siguiente: v1.0',
      releaseSuffix: ' · siguiente: v1.0',
      summary:
        'Documentos de despliegue a partir de un issue y sus commits, reportes de QA del sprint, exportación de páginas y detección de deuda técnica. Modo comando para CI; modo visual con barra de comandos /, pantallas de lista y detalle y tres temas.',
      cmdLabel: 'instalar (Linux, macOS, WSL)',
      tags: ['Go', 'TUI', 'CLI', 'Actualizaciones SHA-256'],
    },
  },
  {
    id: 'menel',
    name: 'menel',
    lang: 'Rust',
    repo: 'kaelence-01/menel',
    isPrivate: true,
    status: 'in development',
    summary:
      'An agent-native terminal for developers who work with AI agents: declarative workspaces, agents and subagents in parallel sessions, and a live view of what each one does and costs.',
    cmdLabel: 'design',
    cmd: 'agent-native sessions · portable · windows first',
    tags: ['Rust', 'AI agents', 'Terminal'],
    es: {
      status: 'en desarrollo',
      summary:
        'Una terminal agent-native para quienes trabajan con agentes de IA: espacios de trabajo declarativos, agentes y subagentes en sesiones paralelas y una vista en vivo de lo que hace y cuesta cada uno.',
      cmdLabel: 'diseño',
      cmd: 'sesiones agent-native · portable · windows primero',
      tags: ['Rust', 'Agentes de IA', 'Terminal'],
    },
  },
  {
    id: 'modswitch',
    name: 'modswitch',
    lang: 'Rust',
    repo: 'geomark27/gtav-mod-manager',
    status: 'v0.6+',
    summary:
      'Windows desktop app to inventory and safely toggle story-mode mods for GTA V and Red Dead Redemption 2 without touching original game files. Every change journaled, SHA-256 verified and reversible.',
    cmdLabel: 'download',
    cmd: 'github.com/geomark27/gtav-mod-manager/releases',
    tags: ['Rust', 'Tauri 2', 'React', 'SQLite'],
    es: {
      summary:
        'App de escritorio para Windows que inventaría y activa o desactiva con seguridad mods del modo historia de GTA V y Red Dead Redemption 2 sin tocar los archivos originales del juego. Cada cambio queda registrado, verificado con SHA-256 y es reversible.',
      cmdLabel: 'descargar',
    },
  },
  {
    id: 'r2d2',
    name: 'r2d2-compactor',
    lang: 'Rust',
    repo: 'geomark27/r2d2-compactor',
    stars: 4,
    summary:
      'Native desktop app with two local tools: Compactor shrinks video and images, Convert changes their format. No webview, no runtime, nothing uploaded.',
    cmdLabel: 'download',
    cmd: 'r2d2-compactor-setup.exe  # from Releases',
    tags: ['Rust', 'egui', 'FFmpeg'],
    es: {
      summary:
        'App de escritorio nativa con dos herramientas locales: Compactor reduce el peso de videos e imágenes y Convert cambia su formato. Sin webview, sin runtime y sin subir nada.',
      cmdLabel: 'descargar',
      cmd: 'r2d2-compactor-setup.exe  # desde Releases',
    },
  },
  {
    id: 'nudge',
    name: 'nudge',
    lang: 'Rust',
    repo: 'geomark27/nudge',
    status: 'desktop',
    summary:
      'Recurring desktop reminders that live in the system tray: local, offline and cross-platform, with Done / +5 min / +10 min right on top of your work.',
    cmdLabel: 'stack',
    cmd: 'crates/nudge-core  +  src-tauri',
    tags: ['Rust', 'Tauri 2', 'SQLite'],
    es: {
      status: 'escritorio',
      summary:
        'Recordatorios recurrentes de escritorio que viven en la bandeja del sistema: locales, sin conexión y multiplataforma, con Hecho / +5 min / +10 min encima de lo que estés haciendo.',
    },
  },
  {
    id: 'mapadisco',
    name: 'mapadisco',
    lang: 'Go',
    repo: 'geomark27/mapadisco',
    status: 'windows cli',
    summary:
      'A disk-usage map for Windows from the terminal. Read-only analysis, plus a -clean mode that frees only what is safe to delete.',
    cmdLabel: 'run',
    cmd: 'mapadisco -clean',
    tags: ['Go', 'CLI', 'Windows'],
    es: {
      status: 'cli para windows',
      summary:
        'Un mapa de uso de disco para Windows desde la terminal. Análisis de solo lectura y un modo -clean que libera únicamente lo que se puede borrar con seguridad.',
      cmdLabel: 'ejecutar',
    },
  },
  {
    id: 'delegar',
    name: 'delegar',
    lang: 'Shell',
    repo: 'geomark27/delegar',
    status: 'claude code plugin',
    summary:
      'Claude acts as tech lead: plans, splits work and reviews. Subagents implement in parallel and opencode runs builds and full test suites.',
    cmdLabel: 'use',
    cmd: '/delegar',
    tags: ['AI engineering', 'Claude Code', 'Multi-agent'],
    es: {
      status: 'plugin de claude code',
      summary:
        'Claude actúa como tech lead: planifica, reparte el trabajo y revisa. Los subagentes implementan en paralelo y opencode ejecuta los builds y las suites de pruebas completas.',
      cmdLabel: 'uso',
      tags: ['Ingeniería de IA', 'Claude Code', 'Multiagente'],
    },
  },
  {
    id: 'devlog',
    name: 'devlog',
    lang: 'Shell',
    repo: 'geomark27/claude-devlog-skill',
    status: 'claude code skill',
    summary:
      'A change log with one entry per branch and one card per release. Safe for many agents in parallel, no merge conflicts, verified in CI.',
    cmdLabel: 'verify',
    cmd: './verify.sh',
    tags: ['AI engineering', 'Claude Code', 'CI'],
    es: {
      status: 'skill de claude code',
      summary:
        'Un registro de cambios con una entrada por rama y una tarjeta por release. Seguro con muchos agentes en paralelo, sin conflictos de merge y verificado en CI.',
      cmdLabel: 'verificar',
      tags: ['Ingeniería de IA', 'Claude Code', 'CI'],
    },
  },
  {
    id: 'sync',
    name: 'sync-agent',
    lang: 'Go',
    repo: 'geomark27/sync-agent',
    stars: 4,
    summary:
      'Lightweight daemon that syncs config files across machines through a secret Gist: immutable versions, concurrent-branch detection and explicit conflict resolution.',
    cmdLabel: 'stack',
    cmd: 'fsnotify · sha-256 · gist',
    tags: ['Go', 'Daemon', 'Sync'],
    es: {
      summary:
        'Daemon ligero que sincroniza archivos de configuración entre equipos mediante un Gist secreto: versiones inmutables, detección de ramas concurrentes y resolución explícita de conflictos.',
      tags: ['Go', 'Daemon', 'Sincronización'],
    },
  },
  {
    id: 'sailcast',
    name: 'sailcast',
    lang: 'Go',
    repo: 'geomark27/sailcast',
    stars: 3,
    summary:
      'Multi-cloud CLI that collects, caches and exports cost metrics from AWS, Azure and GCP behind one domain model.',
    cmdLabel: 'run',
    cmd: 'sailcast collect --days 7 --exporter json',
    tags: ['Go', 'AWS', 'Azure', 'GCP'],
    es: {
      summary:
        'CLI multinube que recolecta, cachea y exporta métricas de costo de AWS, Azure y GCP con un único modelo de dominio.',
      cmdLabel: 'ejecutar',
    },
  },
  {
    id: 'raft',
    name: 'distributed-kv',
    lang: 'Go',
    repo: 'geomark27/distributed-kv',
    stars: 1,
    summary:
      'Fault-tolerant key-value store with the Raft consensus algorithm written from scratch: follower, candidate and leader states, log replication and randomized elections.',
    cmdLabel: 'concepts',
    cmd: 'raft · append entries · leader election',
    tags: ['Go', 'Raft', 'Distributed systems'],
    es: {
      summary:
        'Almacén clave-valor tolerante a fallos con el algoritmo de consenso Raft escrito desde cero: estados follower, candidate y leader, replicación de logs y elecciones aleatorias.',
      cmdLabel: 'conceptos',
      tags: ['Go', 'Raft', 'Sistemas distribuidos'],
    },
  },
  {
    id: 'loom',
    name: 'loom',
    lang: 'Go',
    repo: 'geomark27/loom-go',
    stars: 6,
    summary:
      'The project weaver for Go: generates a complete backend in seconds, layered or modular, with Gin and GORM, and the tools to keep extending it.',
    cmdLabel: 'run',
    cmd: 'loom new my-api',
    tags: ['Go', 'CLI', 'Scaffolding'],
    es: {
      summary:
        'El tejedor de proyectos para Go: genera un backend completo en segundos, por capas o modular, con Gin y GORM, y las herramientas para seguir extendiéndolo.',
      cmdLabel: 'ejecutar',
    },
  },
];
