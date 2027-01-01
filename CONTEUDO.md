# Atualização do site da AMAN

O resumo institucional, a identidade do dragão, as regras de participação e as informações de gestão ficam em `data/estatuto.ts`. Caso o estatuto mude, revise também os pilares em `components/home/About.tsx` e a localização em `data/site.ts`. O documento original não é distribuído pelo site.

Em `data/site.ts`, use `historia`, `missao` e `valores` para complementar a apresentação. O campo `fotoTorcida` define a foto de fundo da seção de participação. Preencha `orientacoes` com as instruções de ingresso e `mapa` com o link de localização do campus. Quando houver formulário, contato ou Instagram, o botão “Participar” passa a exibir “Fazer Parte”.

As ilustrações definidas por `arte` em `data/modalidades.ts` aparecem enquanto não houver uma `foto` para a modalidade. A imagem de compartilhamento fica em `public/images/aman-social.jpg` (1200 × 630).

Edite os arquivos em `data/`. Salve as imagens em `public/images/` e use caminhos como `/images/equipe.webp`. Use URLs completas com https para links externos. Campos com ? são opcionais. Nos arquivos que terminam em `= []`, inclua os registros entre os colchetes, separados por vírgulas.

- **site.ts** — informe o link do formulário, Instagram, e-mail e WhatsApp (somente números, com país e DDD). O campo contato aceita link próprio e tem prioridade sobre WhatsApp e e-mail. fotoSobre ativa a fotografia institucional. Adicione empresas em parceiros e o link de captação em parceria.
- **modalidades.ts** — a lista segue as propostas da seção 8 do projeto de criação. Revise os itens e altere `confirmadas` para `true` quando a oferta for oficial. Remova os itens para ocultar a seção. Cada modalidade aceita foto, horario, local e interesse (link). Sem link específico, o botão abre uma conversa sobre a modalidade no WhatsApp da AMAN, se configurado. A pessoa escolhe se envia a mensagem.
- **eventos.ts** — inclua nome, data no formato ISO com fuso de Recife (`AAAA-MM-DDTHH:mm:00-03:00`), local e, se disponíveis, foto e inscricao (link). O início do evento determina a passagem ao histórico. Datas inválidas são ignoradas.
- **galeria.ts** — cada foto precisa de src, alt (descrição da cena) e categoria da lista no início do arquivo.
- **diretoria.ts** — inclua nome e cargo, com foto e redes opcionais. Use um registro por pessoa da presidência, vice-presidência, esportes, marketing, finanças, eventos e demais áreas.
- **produtos.ts** — preencha nome e disponivel (true ou false). preco é um número com ponto decimal. tamanhos aceita uma lista como ["P", "M", "G"]. O link url do produto tem prioridade sobre loja em site.ts e depois WhatsApp.

Galeria, diretoria, loja e parceiros entram no menu com o primeiro registro. Confira em `npm run dev`. Antes da publicação, configure SITE_URL no ambiente de build com a origem oficial, incluindo https, e refaça `npm run build`. Sem essa variável os metadados apontam para localhost.

## Projeto de criação

Os canais de contato em `data/site.ts` vieram do item 18.1 do rascunho. Confira se permanecem atuais antes da publicação. A origem da iniciativa aparece em `historia`. As ideias de eventos aparecem em `components/home/Eventos.tsx` enquanto a agenda estiver vazia. O ano do documento não foi usado como data de fundação.

Para habilitar inscrições, cole em `formulario` o link de resposta do Google Forms. Verifique em uma janela anônima se o formulário aceita respostas. O endereço de edição do rascunho não deve ser usado no site.
