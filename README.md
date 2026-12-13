# ZIS — Visão executiva (demo)

Protótipo estático de um painel para a administração da ZIS. A demonstração reúne portfólio, projetos, responsáveis, acompanhamento, evidências, decisões, relatórios, pauta da coordenação, oportunidades, rede de participantes, resultados e agenda.

Todos os projetos, nomes, retratos, números, comentários e imagens são **ilustrativos**. Este repositório não contém dados operacionais reais da ZIS.

## Abrir localmente

Abra `index.html` em um navegador. O painel não requer instalação ou servidor. Todos os arquivos CSS e `extension.js` devem permanecer ao lado de `index.html`.

## Percurso recomendado para a apresentação

1. Na visão geral, abra **Ver este percurso** para acompanhar uma necessidade do Rio até um projeto iniciado com parceiros em Miami.
2. Abra o projeto relacionado para mostrar marcos, comentários, evidências, pessoas e relatório.
3. Em **Minha pauta**, mostre as decisões pendentes e marque um item como resolvido. Essa mudança é local e se perde ao recarregar.
4. Explore **Rede**, **Resultados e impacto** e **Agenda** para mostrar como a administração acompanha pessoas, entregas e próximos passos.

As outras oportunidades e projetos também têm conexões navegáveis. Todos os nomes, organizações, retratos, datas, números e resultados são demonstrativos.

## Publicar no Cloudflare Pages

Ao conectar este repositório, escolha a branch `main`, deixe o preset como **None** (site estático), sem comando de build, e use a raiz do repositório como diretório de saída. O arquivo `index.html` já está na raiz.

## Publicar na Vercel

O site também funciona na Vercel com preset **Other**, sem comando de build e com `index.html` na raiz. O plano Hobby não permite integrar automaticamente um repositório privado de uma organização GitHub; para manter esse fluxo gratuito, use o Cloudflare Pages ou publique os arquivos manualmente.

## Identidade visual

O painel usa o sistema monocromático do onboarding, tendo como referência `zis-onboarding/samples/2026-12-13 app v1/index.html` e a versão publicada consultada em 13/12/2026.

- `design-system.css`: tokens de cores, tipografia, raios e movimento do onboarding.
- `layout.css` e `extension.css`: estrutura e responsividade das telas.
- `theme.css`: componentes do painel aplicando a identidade visual.

O painel abre no tema claro por padrão, seguindo as telas de referência do aplicativo. O botão no cabeçalho permite alternar os temas; `?theme=black` abre o escuro e `?theme=white` abre o claro. Fotos são apresentadas em escala de cinza por CSS. Os estados usam rótulos, preenchimento e bordas, com foco visível para teclado e respeito à preferência por movimento reduzido.

## Experiência mobile

Até 700 px, o painel usa uma composição própria inspirada nas telas do app do Pedro: rede ilustrativa na entrada, ações em linhas, feed de projetos, áreas da rede em blocos e pauta em lista. A barra inferior oferece Início, Projetos, Rede e Pauta; agenda, decisões, conexões, resultados e relatórios continuam disponíveis na entrada e em todas as opções. O layout se adapta ao mudar a largura da janela.
