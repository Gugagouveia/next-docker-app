# Gustavo Gouveia — Portfólio 2.0

## Conceito implementado

**Engenharia em movimento.** A experiência acompanha uma conexão: a pessoa por trás do código, sua trajetória, as ferramentas, o caminho de uma requisição, a formação e a próxima conversa.

O sistema visual combina grafite, verde mineral e um detalhe violeta da identidade anterior. Geist e Geist Mono são servidas localmente. Uma cópia WebP otimizada do retrato original mantém suas cores naturais e recebe máscara e composição com órbitas, eixos e coordenadas de Recife em CSS. A fotografia original permanece intacta. Nenhuma fotografia ou informação profissional foi gerada.

## Transformações e funcionalidades

- Hero reconstruído, nome com revelação por máscara, fotografia em composição orbital, iluminação orientada pelo cursor e parallax moderado no desktop.
- Navegação flutuante, indicação da seção ativa, progresso de leitura, atalhos e menu mobile com contenção de foco.
- Perfil em bento assimétrico: texto profissional, mapa gráfico de localização e diagrama de camadas.
- Experiências Aramis e Devbox em capítulos selecionáveis por mouse, toque ou setas do teclado. Responsabilidades adicionais ficam disponíveis por expansão.
- Explorador das cinco categorias de competências existentes. Cada tecnologia selecionada apresenta uma descrição de seu papel; não há percentuais de domínio.
- **Connection Lab:** simulação local de requisição com fluxo direto ou com RabbitMQ, inspeção dos quatro nós, rastro de execução, resposta, repetição e cancelamento. A arquitetura é explicitamente ilustrativa.
- Formação em composição editorial e contato com tipografia ampla, links profissionais, cópia de e-mail e os dois PDFs originais.
- Rodapé compacto com créditos e retorno ao início, sem repetir o monograma, a apresentação profissional ou slogans do restante da página.
- Command Palette com Ctrl+K e Cmd+K, busca sem distinção de acentos, navegação por teclado, Escape, contenção e restauração de foco. Permite navegar, abrir redes, acessar contato, baixar PDFs, trocar idioma e tema.
- Português e inglês com metadados localizados; idioma e tema persistem quando o armazenamento está disponível.
- Temas escuro e claro, foco visível, skip link e alternativa funcional com `prefers-reduced-motion`.
- Revisão editorial dos idiomas: localização apresentada diretamente como “Recife, PE · Brasil”, chamadas mais naturais e rótulos de seções e do laboratório localizados. O nome aparece sem ponto final no hero e na imagem de compartilhamento.
- Nova imagem Open Graph e favicon. O domínio na imagem de compartilhamento foi corrigido para `gustavogouveia.tech`.

## Engenharia e dependências

Não foram adicionadas dependências npm. A stack permanece Next.js 16, React 19, TypeScript e Lucide.

O movimento usa CSS, SVG, IntersectionObserver e requestAnimationFrame. O hook agrupa atualizações de scroll/cursor em frames, observa seções importadas dinamicamente e remove listeners, observers e frames ao desmontar. Animações ambientais são ativadas pela presença da seção na viewport. O laboratório possui um chunk separado e limpa seus temporizadores.

A medição identificou um problema no standalone Windows: o módulo nativo Sharp copiado para `.next/standalone` não carregava e o otimizador retornava silenciosamente o PNG original de **663.122 bytes**. A entrega do retrato passou a usar uma versão WebP com transparência de **51.844 bytes**, aproximadamente **92% menor**, sem depender de conversão durante a requisição. A versão usa as mesmas dimensões e fotografia, com qualidade 88 e canal alpha preservado. O `unoptimized` do componente Image evita uma segunda conversão; o arquivo servido já está otimizado. O retrato tem prioridade de download explícita, e sua entrada no mobile dura 1 segundo.

Fontes WOFF2 foram copiadas dos arquivos Geist já distribuídos com o Next instalado, sem download em runtime ou durante o build. A licença SIL OFL acompanha as fontes em `app/fonts/OFL.txt`.

O Dockerfile, os mecanismos de publicação, o modo standalone e os PDFs foram preservados. `.dockerignore` passou a excluir ferramentas locais de QA, capturas e cache TypeScript do contexto de build. O lint exclui essas ferramentas e relatórios da aplicação.

## Arquivos alterados e adicionados

| Área | Arquivos |
| --- | --- |
| Entrada e identidade | `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `app/icon.svg`, `app/opengraph-image.tsx`, `app/fonts/*`, `public/images/retrato-gustavo-gouveia.webp` |
| Novas composições | `components/Hero.tsx`, `components/ProfileSection.tsx`, `components/Navigation.tsx`, `components/ArchitectureLab.tsx`, `components/ContactSection.tsx` |
| Seções reconstruídas | `components/ExperienceSection.tsx`, `components/SkillsSection.tsx`, `components/EducationSection.tsx`, `components/Footer.tsx` |
| Preferências e comandos | `components/CommandMenu.tsx`, `components/LanguageToggle.tsx`, `components/ThemeProvider.tsx` |
| Conteúdo e movimento | `constants/design-copy.ts`, `hooks/usePortfolioMotion.ts` |
| Verificação e documentação | `package.json`, `eslint.config.mjs`, `.dockerignore`, `README.md`, `docs/redesign-v2.md`, `.qa-tools/redesign-*`, `artifacts/redesign-v2/*` |

Os dados profissionais de `constants/content.ts`, os currículos e a fotografia foram mantidos. As pastas locais `.qa-tools/` e `artifacts/` já existiam como arquivos não rastreados; as evidências desta entrega estão separadas em `artifacts/redesign-v2/`.

## Execução local

```powershell
npm.cmd install
npm.cmd run dev
```

Abra `http://localhost:3000`. No PowerShell desta máquina, `npm.cmd` evita a restrição de execução aplicada ao shim `npm.ps1`; não é necessário alterar a política do sistema. Em outros shells, `npm` funciona normalmente.

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd run start
```

Para as verificações de navegador, as ferramentas Playwright, axe e Lighthouse já disponíveis em `.qa-tools/node_modules` foram reutilizadas. Elas não fazem parte das dependências de produção:

```powershell
$env:BASE_URL='http://127.0.0.1:3001'
node .qa-tools/redesign-audit.cjs
node .qa-tools/redesign-extra.cjs
node .qa-tools/redesign-preview.cjs
node .qa-tools/redesign-lighthouse.mjs mobile
node .qa-tools/redesign-lighthouse.mjs desktop
```

O servidor precisa estar executando na URL indicada. Para iniciar o standalone nessa porta, use `$env:PORT='3001'; npm.cmd run start` após o build.

## Evidências e limites

As capturas anteriores foram feitas antes de modificar o frontend. Os arquivos `before-hero-desktop.png` e `before-hero-mobile.png` mostram a primeira dobra anterior; `after-hero-desktop.png` e `after-hero-mobile.png` mostram a composição reconstruída. Há também páginas completas, capturas das seções, estados interativos e a matriz por resolução, idioma e tema.

| Comparação | Antes | Depois |
| --- | --- | --- |
| Desktop | [1440px, primeira dobra](../artifacts/redesign-v2/before-hero-desktop.png) | [1440px, primeira dobra](../artifacts/redesign-v2/after-hero-desktop.png) |
| Mobile | [390px, primeira dobra](../artifacts/redesign-v2/before-hero-mobile.png) | [390px, primeira dobra](../artifacts/redesign-v2/after-hero-mobile.png) |
| Página completa | [Desktop anterior](../artifacts/redesign-v2/before-desktop.png) | [Novo desktop](../artifacts/redesign-v2/after-desktop.png) |
| Página completa | [Mobile anterior](../artifacts/redesign-v2/before-mobile.png) | [Novo mobile](../artifacts/redesign-v2/after-mobile.png) |

Os relatórios verificáveis ficam em [validation.json](../artifacts/redesign-v2/validation.json), [extra-validation.json](../artifacts/redesign-v2/extra-validation.json) e [motion-validation.json](../artifacts/redesign-v2/motion-validation.json).

## Resultados reais da validação

As verificações foram feitas contra o build de produção em `http://127.0.0.1:3001`:

| Verificação | Resultado |
| --- | --- |
| `npm.cmd run lint` | Passou, sem erros ou avisos ESLint |
| `npm.cmd run typecheck` | Passou |
| `npm.cmd run build` | Passou; página e imagem Open Graph geradas estaticamente |
| `npm.cmd run start` | Standalone executado e utilizado nos testes |
| Matriz de layout | 40 combinações, sem overflow de página nem elementos de conteúdo fora da largura |
| Resoluções | 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 e 2560px |
| Idiomas e temas | PT/EN × claro/escuro em cada resolução |
| Integração Playwright | 11 cenários funcionais passaram, sem erros de página ou respostas HTTP de erro na auditoria principal |
| Toque e cancelamento | Menu, todas as categorias/tecnologias e laboratório em 320px; reset durante animação sem atualizações atrasadas |
| Recursos | Os dois PDFs foram baixados, seu cabeçalho PDF foi conferido, e a cópia de e-mail foi verificada pelo clipboard real do navegador |
| Redes | Comandos GitHub e LinkedIn abriram novas abas nos destinos corretos, com resposta externa simulada |
| Open Graph | Resposta PNG válida, capturada e inspecionada |
| axe WCAG A/AA, 2.0–2.2 | Sem violações nas 16 verificações da matriz/estados/toque e nas 2 verificações adicionais com movimento normal |
| Movimento normal | Títulos revelados nas seis seções; inspeção visual, progresso, cursor e alternativas de movimento reduzido verificados |
| `git diff --check` | Passou |

O repositório não tinha um script de testes unitários. As verificações de integração adicionadas exercitam o comportamento das novas interfaces, em vez de apenas conferir a presença de elementos no DOM.

As primeiras medições de desempenho ajudaram a identificar e eliminar a entrega do PNG original pelo fallback do otimizador. Também foram corrigidos a contenção/restauração de foco, os rótulos acessíveis, o contraste no tema claro e a ativação das máscaras de título no scroll. O estado inicial das animações não faz mais uma transição inversa ao inicializar.

Os relatórios Lighthouse em HTML e JSON ficam em `artifacts/redesign-v2/lighthouse-mobile.*` e `artifacts/redesign-v2/lighthouse-desktop.*`. São medições locais individuais, sujeitas a variação, com os perfis de simulação padrão da ferramenta. O resultado final está abaixo.

| Lighthouse | Mobile | Desktop |
| --- | --- | --- |
| Performance | 95 | 95 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 1,2 s | 0,4 s |
| LCP | 2,9 s | 0,6 s |
| CLS | 0 | 0,001 |
| TBT | 40 ms | 180 ms |

O LCP mobile medido ainda está acima da referência de 2,5 s; deve ser acompanhado no domínio publicado e em aparelhos reais. O teste local não produz INP de campo.

A versão publicada foi tentada por ferramenta web e por Chrome, mas a rede deste ambiente bloqueou o acesso. A comparação disponível é com o estado local original. Os testes usam Chrome/Chromium, incluindo emulação de toque; não substituem testes em aparelhos físicos ou Safari/Firefox. O CLI Docker está instalado, mas o daemon não está disponível (`docker_engine` não encontrado); a imagem Docker não foi construída. O build Next e a execução standalone de produção foram validados. Não foi executado deploy, commit ou push. A simulação do laboratório não faz chamadas a sistemas corporativos. Os destinos GitHub/LinkedIn foram verificados por abertura de novas abas com resposta de rede simulada, sem depender de acesso externo. Nenhuma medição local equivale a Core Web Vitals de usuários reais em produção.
