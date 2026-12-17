# Histórico de versões

Mais recente primeiro. PATCH a cada envio ao GitHub; MAJOR/MINOR só quando pedido.

## 0.1.24 — 2026-12-17

- Homepage: aviso vermelho ao abrir o site alertando que empresas se passam pela BMsoft cobrando boletos de supostas pendências financeiras; só a BMsoft, pelo seu canal de atendimento, faz cobrança. Mostra telefone, WhatsApp e financeiro@bmsoft.com.br. Aparece uma vez por sessão do navegador. (componente `AvisoGolpe`).

## 0.1.23 — 2026-12-16

- Área das Revendas: o card "Interativo" agora abre http://bmsoft.ddns.net:8090 (antes, porta 7579).

## 0.1.22 — 2026-12-14

- Natal: o trenó do Papai Noel agora é um GIF animado (Papai Noel acenando e renas galopando, de imagensanimadas.com, `src/assets/images/natal_treno_imagensanimadas_0011.gif`), espelhado para voar da esquerda para a direita, no lugar da imagem fixa do Pixabay.

## 0.1.21 — 2026-12-14

- Natal: as bolinhas agora ficam penduradas em fios no topo da página inicial, balançando (lisas e listradas), em vez de cair.
- Natal: Papai Noel no trenó com renas (imagem do Pixabay, `src/assets/images/natal_treno_pixabay_10010088.png`) atravessa o topo da esquerda para a direita a cada 30 s, cada vez numa altura sorteada. Clicando no trenó, ele arranca para a direita tocando "Ho ho ho, Merry Christmas" (`public/sons/ho-ho-ho.mp3`).
- Tudo no `HeroSection` (`BolinhasNatal`, `PapaiNoel`) e no `globals.css`, para tirar depois das festas; nada se mexe para quem desligou as animações no sistema.

## 0.1.20 — 2026-12-14

- Natal: bolinhas coloridas caindo do topo da página inicial, por trás dos textos (componente `BolinhasNatal` no `HeroSection` e animação `bolinha-cair` no `globals.css`, para tirar depois das festas). Não aparecem para quem desligou as animações no sistema.

## 0.1.19 — 2026-12-10

- Natal: gorro de Papai Noel sobre o "o" do logo grande do topo da página inicial (componente `GorroNatal` no `HeroSection`, para tirar depois das festas).
- `npm run dev` sobe sempre na porta 3060 (porta fixa da homepage).

## 0.1.18 — 2026-11-30

- Suporte e leads no novo endereço do CRM: widget, link de suporte e envio do "Agendar Apresentação" passam de sol.bmsoft.com.br para sol.bm.inf.br.

## 0.1.17 — 2026-11-25

- Suporte e leads no novo endereço do CRM: widget, link de suporte e envio do "Agendar Apresentação" passam de crm.bmsoft.com.br para sol.bmsoft.com.br.

## 0.1.16 — 2026-11-19

- sql/aplicativo_orcamentofacil.sql: removidas as URLs coladas por engano no fim do arquivo (o script voltou a rodar).

## 0.1.15 — 2026-11-19

- Dicas (tooltips) no padrão BMsoft em todo o app: caixa escura com seta no lugar da dica nativa do navegador.

## 0.1.14 — 2026-10-26

- Área das Revendas: o card "Suporte" passa a abrir help.bmsoft.com.br (antes suporte.bmsoft.com.br).

## 0.1.13 — 2026-10-23

- Aplicativos Especiais: entrou o BM-Otica (óticas: receitas, OS, laboratórios, WhatsApp e integração com o BMsoft). Cards em 5 colunas no computador grande, 3 em telas médias e 2 em tablets; textos da página citam as óticas.
- Página `/especiais`: botão "Voltar ao topo" no rodapé de cada aplicativo.

## 0.1.12 — 2026-10-20

- Aplicativos Especiais com os nomes novos: OdontoSys → BM-Odonto, PrintControl → BM-Locaprint, Orçamento Fácil → BM-Movelplan (cards da página inicial, página `/especiais` e descrição para o Google). As âncoras da página continuam as mesmas.

## 0.1.11 — 2026-10-13

- Aplicativos Especiais: entrou o Orçamento Fácil (marcenarias e móveis planejados). Cards em 4 colunas no computador e 2 em telas médias; textos da página citam as marcenarias.

## 0.1.10 — 2026-10-13

- Seção "Aplicativos Especiais" na página inicial (depois de Aplicativos): cards de MeuConsultorioWeb, OdontoSys e PrintControl, levando à página nova `/especiais`.
- Página `/especiais`, no padrão da Área das Revendas: atalhos, descrição, recursos de destaque e público de cada aplicativo, e botão para agendar apresentação. Conteúdo em `lib/especiais.ts`.
- MeuConsultorioWeb com a playlist do YouTube na página (campo `playlist`, para os outros receberem os seus vídeos).

## 0.1.9 — 2026-10-06

- Área das Revendas: card "Suporte" (suporte.bmsoft.com.br, nova aba); os cards ficam em 4 colunas no computador e 2 em telas médias.

## 0.1.8 — 2026-10-06

- Página Área das Revendas (`/revendas`): atalhos para Interativo, Mantis e Fórum (abrem em nova aba), com o fundo da página inicial. Link "Área das Revendas" no menu, antes de "Falar com Consultor" (e no menu do celular).
- Menu: saiu o botão "Simulador IA" (o "Simulador IA de Sistemas" do início continua).

## 0.1.7 — 2026-10-06

- Links do menu (Início, Aplicativos...): a seção para logo abaixo do menu fixo, sem ficar escondida atrás dele (antes, "Início" cortava o logo grande).

## 0.1.6 — 2026-10-06

- Contato: o painel de chat simulado da Eloisa virou um botão "Falar com a equipe agora", que abre o chat do widget de suporte (sem o widget, a página de suporte em nova aba).
- Suporte do menu e o botão novo usam `lib/suporte.ts`: só abrem o chat se estiver fechado (antes, com o chat aberto, o clique fechava).

## 0.1.5 — 2026-10-06

- "Agendar Apresentação" envia de verdade: rota `/api/lead` repassa ao CRM Web (crm.bmsoft.com.br, empresa 1), que cria o lead e o negócio no funil. Campo-isca contra robôs; erros internos do CRM viram mensagem genérica.
- "Sistema de Interesse" lista os aplicativos ativos da tabela `aplicativos`.
- Ícones novos para os aplicativos: impressora, integracao, pesquisa, moveis.
- SQL dos registros de PrintControl, BM API, Acerto de Estoque, EstoqueWEB, Carga e Orçamento Fácil em `sql/`.

## 0.1.4 — 2026-10-06

- Aplicativos vêm do MySQL (banco `homepage`, tabela `aplicativos`): rota `/api/aplicativos` (só ativos, na ordem; cache de 1 min no Vercel). Credenciais em `MYSQL_*` no ambiente. SQL da tabela e dos registros (ERP, Força de Vendas, PDV, Service, BI, CRM, B2B, Produção Lite) em `sql/`.
- Seção Aplicativos: menu em cards (ícone, nome, título e descrição curta), quebrando em quantas linhas precisar; ícone, imagem e link "Saiba mais" por aplicativo.
- Header: "Suporte" como botão verde, "Simulador IA" só com borda azul, WhatsApp com fundo cinza escuro.
- Cursor de mão em todos os botões.
- Simulador IA: sem "padarias" e título "Próximo Passo Recomendado".

## 0.1.3 — 2026-10-06

- Nossa História: subtítulo "de uma pequena software house para um parceiro regional"; fundação em Rio do Sul, SC; NF-e com "mercado catarinense".

## 0.1.2 — 2026-10-06

- Abertura: logo da BMsoft grande acima do texto, alinhado à esquerda, com entrada suave.
- Header: botão do WhatsApp (47) 99116-6107 depois de "Falar com Consultor" (também no celular, ao lado do Simulador).
- Botões de WhatsApp do Simulador IA e do Contato agora vão para (47) 99116-6107 (antes um número de exemplo).
- Removido o ícone "N" de depuração do Next em modo de desenvolvimento.

## 0.1.1 — 2026-10-06

- Primeiro envio ao GitHub.
- Header com o logo da BMsoft no lugar do texto; menu ganhou "Suporte" (abre o chat do widget; sem o widget, a página de suporte do CRM em nova aba).
- Widget de suporte do CRM Web (crm.bmsoft.com.br) em todas as páginas.
- Abertura: foto de notebook (Pexels) como fundo à direita, com transição suave para o texto e ícones "holográficos" animados; saiu o quadro "dashboard_bmsoft_erp.exe" e a imagem antiga.
- Site todo em Jost (inclusive números e rótulos que usavam font-sans/font-mono).
- Simulador AI: modelo Gemini trocado para gemini-3.8-flash (o 2.5-flash não está mais disponível para contas novas).
- Textos: público-alvo sem Padarias e Drogarias; marco de 2023 com nova descrição da nuvem; telefone/WhatsApp e sede de Rio do Sul/SC; atendente Eloisa; CNPJ 08.511.951/0001-37; rodapé sem Certificação e sem "Feito com orgulho nacional".
