export type Locale = 'en' | 'pt'

export const translations = {
  en: {
    nav: {
      skills: 'Skills',
      install: 'Install',
      docs: 'Docs',
    },
    hero: {
      badge: 'Runic',
      title1: 'Find a skill',
      title2: 'in your editor',
      subtitle: 'Search for a task like reviewing an API or testing a checkout. Runic returns a shortlist and sends your editor the instructions you select.',
      cta_install: 'Install now',
      cta_browse: 'Browse skills',
      stat_domains: 'Domains',
      stat_ides: 'IDEs',
      stat_license: 'License',
    },
    features: {
      eyebrow: 'Why runic',
      title: 'From search to code review',
      subtitle: 'Open a change in your editor and ask for a review. Here is one way to use Runic.',
      items: [
        {
          title: 'Find a skill',
          description: 'Search for code-review with runic-search and compare the names and descriptions.',
        },
        {
          title: 'Load the instructions',
          description: 'Use runic-get-skill to load the full text of the skill you picked.',
        },
        {
          title: 'Check a real example',
          description: 'For a checkout change, ask where the server calculates shipping and validates the final price.',
        },
        {
          title: 'Test the fix',
          description: 'Use generate-tests to cover a discount, a shipping fee and an item that just sold out.',
        },
        {
          title: 'Browse by domain',
          description: 'This page features a selection of skills. Use runic-list in your editor to see every skill in your installed version.',
        },
        {
          title: 'Make it your own',
          description: 'Each skill is a Markdown file. Open the source on GitHub and adapt it to your team.',
        },
      ],
    },
    install: {
      eyebrow: 'Installation',
      title: 'Works with your IDE',
      subtitle: 'Install via MCP protocol — no repo clone, no build step.',
      why_npx: 'Why npx?',
      quick_start: 'Quick start',
      quick_start_subtitle: 'After installing, try asking your AI:',
      node_req: 'Requires Node.js ≥ 18. Run',
      node_verify: 'to verify.',
      ide_descriptions: {
        claude: 'Add to Claude Code via MCP',
        cursor: 'Add to your project or globally',
        windsurf: 'Add via Windsurf MCP settings',
        vscode: 'Add via VS Code MCP config',
        jetbrains: 'Add via JetBrains AI MCP config',
      },
      ide_notes: {
        cursor: 'Place at project root for per-project, or ~/.cursor/mcp.json for global. Restart Cursor after saving.',
        windsurf: 'Open Windsurf → Settings → Cascade → MCP Servers. Or edit the config file directly.',
        vscode: 'Requires VS Code with Copilot, Continue, or another MCP-compatible extension.',
        jetbrains: 'Requires JetBrains AI Assistant (2024+). Open Settings → Tools → AI Assistant → MCP Servers.',
      },
      npx_features: [
        {
          icon: '⚡',
          title: 'Zero-config install',
          description: 'One command. No cloning, no building. npx handles everything.',
        },
        {
          icon: '🔌',
          title: 'MCP native',
          description: 'Works via MCP protocol across all major IDEs. Pick your preferred IDE.',
        },
        {
          icon: '🎯',
          title: 'Auto-triggered',
          description: 'Skills activate automatically based on context — no slash commands needed.',
        },
        {
          icon: '🔄',
          title: 'Always up to date',
          description: 'See the published package on npm and check the version installed in your project.',
        },
      ],
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Everything you need to ship',
      subtitle: 'Skills organized into focused domains. Each follows the 10-Pattern Framework for consistent, reliable behavior.',
      all: 'All',
      count_label: 'skills',
    },
    runedraw: {
      eyebrow: 'New skill',
      title: 'RuneDraw — diagrams that ship',
      subtitle: 'Turn plain-language requirements or Mermaid input into polished, validated architecture and workflow diagrams — standalone HTML with inline SVG, dark/light themes, and PNG/WebM export. The render below is generated live by RuneDraw.',
      demo_caption: 'Live RuneDraw render — "Sample Web App" (3-tier SaaS on AWS)',
      open_full: 'Open full demo',
      points: [
        {
          icon: '🎨',
          title: 'Polished output',
          description: 'Dark/light themes, signal-flow presets, trace motion, and a guided multi-view canvas.',
        },
        {
          icon: '✅',
          title: 'Validated geometry',
          description: 'Orthogonal routing, crossings, and label-clearance checks pass before anything ships.',
        },
        {
          icon: '🗂️',
          title: 'Five diagram types',
          description: 'Architecture, workflow, sequence, data-flow, and lifecycle/state diagrams from one spec.',
        },
      ],
    },
    footer: {
      tagline: 'Runic · A searchable catalog of skills for your editor.',
      made_with: 'MIT License',
    },
  },

  pt: {
    nav: {
      skills: 'Skills',
      install: 'Instalar',
      docs: 'Docs',
    },
    hero: {
      badge: 'Runic',
      title1: 'Skills para usar',
      title2: 'no seu editor',
      subtitle: 'Busque uma tarefa, como revisar uma API ou testar um checkout. O Runic mostra as opções e envia ao editor as instruções da skill escolhida.',
      cta_install: 'Instalar agora',
      cta_browse: 'Ver skills',
      stat_domains: 'Domínios',
      stat_ides: 'IDEs',
      stat_license: 'Licença',
    },
    features: {
      eyebrow: 'Por que runic',
      title: 'Da busca à revisão de código',
      subtitle: 'Abra uma alteração no editor e peça uma revisão. Veja como o Runic ajuda em cada etapa.',
      items: [
        {
          title: 'Encontre uma skill',
          description: 'Use runic-search com o termo code-review para comparar os resultados pelo nome e pela descrição.',
        },
        {
          title: 'Escolha o que carregar',
          description: 'Com runic-get-skill, o assistente recebe as instruções completas apenas da opção que você escolheu.',
        },
        {
          title: 'Confira um caso concreto',
          description: 'Em um checkout, por exemplo, peça para conferir onde o servidor calcula o frete e valida o preço final.',
        },
        {
          title: 'Teste a correção',
          description: 'Use generate-tests para cobrir um pedido com desconto, outro com frete e uma tentativa de compra sem estoque.',
        },
        {
          title: 'Explore por área',
          description: 'Esta página reúne uma seleção de skills. Para conferir o catálogo da versão instalada, use runic-list no editor.',
        },
        {
          title: 'Adapte ao seu projeto',
          description: 'Cada skill é um arquivo Markdown. Consulte o código no GitHub e ajuste as instruções às regras da sua equipe.',
        },
      ],
    },
    install: {
      eyebrow: 'Instalação',
      title: 'Funciona com sua IDE',
      subtitle: 'Instale via protocolo MCP — sem clonar repo, sem build.',
      why_npx: 'Por que npx?',
      quick_start: 'Início rápido',
      quick_start_subtitle: 'Após instalar, tente perguntar à sua IA:',
      node_req: 'Requer Node.js ≥ 18. Execute',
      node_verify: 'para verificar.',
      ide_descriptions: {
        claude: 'Adicionar ao Claude Code via MCP',
        cursor: 'Adicionar ao projeto ou globalmente',
        windsurf: 'Adicionar via configurações MCP do Windsurf',
        vscode: 'Adicionar via config MCP do VS Code',
        jetbrains: 'Adicionar via config MCP do JetBrains AI',
      },
      ide_notes: {
        cursor: 'Coloque na raiz do projeto para escopo de projeto, ou ~/.cursor/mcp.json para global. Reinicie o Cursor após salvar.',
        windsurf: 'Abra Windsurf → Configurações → Cascade → MCP Servers. Ou edite o arquivo de configuração diretamente.',
        vscode: 'Requer VS Code com Copilot, Continue ou outra extensão compatível com MCP.',
        jetbrains: 'Requer JetBrains AI Assistant (2024+). Abra Configurações → Ferramentas → AI Assistant → MCP Servers.',
      },
      npx_features: [
        {
          icon: '⚡',
          title: 'Instalação sem configuração',
          description: 'Um comando. Sem clonar, sem builds. O npx cuida de tudo.',
        },
        {
          icon: '🔌',
          title: 'MCP nativo',
          description: 'Funciona via protocolo MCP em todas as principais IDEs. Escolha sua IDE preferida.',
        },
        {
          icon: '🎯',
          title: 'Ativação automática',
          description: 'Skills ativam automaticamente com base no contexto — sem slash commands.',
        },
        {
          icon: '🔄',
          title: 'Sempre atualizado',
          description: 'Consulte o pacote no npm e confira a versão instalada no projeto.',
        },
      ],
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Tudo que você precisa para entregar',
      subtitle: 'Skills organizadas em domínios focados. Cada uma segue o Framework de 10 Padrões para comportamento consistente e confiável.',
      all: 'Todos',
      count_label: 'skills',
    },
    runedraw: {
      eyebrow: 'Nova skill',
      title: 'RuneDraw — diagramas que vão para produção',
      subtitle: 'Transforme requisitos em linguagem natural ou input Mermaid em diagramas de arquitetura e fluxo polidos e validados — HTML autônomo com SVG inline, temas claro/escuro e exportação PNG/WebM. O render abaixo é gerado ao vivo pelo RuneDraw.',
      demo_caption: 'Render ao vivo do RuneDraw — "Sample Web App" (SaaS 3 camadas na AWS)',
      open_full: 'Abrir demo completa',
      points: [
        {
          icon: '🎨',
          title: 'Saída refinada',
          description: 'Temas claro/escuro, presets signal-flow, animação trace e canvas guiado com múltiplas visões.',
        },
        {
          icon: '✅',
          title: 'Geometria validada',
          description: 'Rotas ortogonais, cruzamentos e folgas de rótulo são verificados antes de qualquer entrega.',
        },
        {
          icon: '🗂️',
          title: 'Cinco tipos de diagrama',
          description: 'Arquitetura, workflow, sequência, data-flow e lifecycle/estado a partir de uma única spec.',
        },
      ],
    },
    footer: {
      tagline: 'Runic · Catálogo de skills para o seu editor.',
      made_with: 'Licença MIT',
    },
  },
}

export type Translations = typeof translations['en']
