# Notas de atualização

Todas as mudanças do FixUp, da mais recente para a mais antiga.
As versões seguem o formato `MAIOR.MENOR.CORREÇÃO`: o primeiro número muda quando o app muda de forma
grande, o segundo quando ganha recursos novos e o terceiro quando só há correções.

## 3.3.6 — 30 de novembro de 2026

### Mudou

- **Novo visual minimalista das categorias**: as 15 ilustrações do pica-pau em `img/categorias/`
  (incluindo Piscina) foram substituídas pelo desenho em traço contínuo branco (mantido branco no
  tema escuro e adaptado para azul-marinho no tema claro, com destaque azul ao passar o cursor).
- **Cache-busting nas imagens de categoria** (`?v=3.3.6` em `js/data.js`) e **APK Android
  atualizado para 3.3.6**.

## 3.3.5 — 21 de novembro de 2026

### Mudou

- **Parte da plataforma ajustada para 12%** (`commissionRate: 0.12` em `js/config.js`), mantendo o
  modelo de preço cego (o cliente vê o total e o profissional vê o valor líquido, 88% do serviço +
  deslocamento integral).
- **APK Android atualizado para 3.3.5**, incorporando todas as atualizações recentes do site
  (categorias, agendamentos, bloco Seguro e confiável e novos símbolos).

## 3.3.4 — 17 de novembro de 2026

### Corrigido

- Depois de uma atualização, o navegador podia continuar mostrando a versão anterior por até
  10 minutos (ou até recarregar a página), porque guardava os arquivos de CSS e JavaScript. Foi assim
  que a lupa da 3.3.2 continuou aparecendo em cima do bico depois da correção da 3.3.3. Agora o
  `index.html` pede cada arquivo com o número da versão (`js/ui.js?v=3.3.4`), e cada versão nova é
  baixada na hora. A marca é atualizada por `node ferramentas/versao.js`.

## 3.3.3 — 17 de novembro de 2026

### Corrigido

- No bloco "Quem já resolveu um caso como o seu", a lupa ficava por cima do bico do pica-pau. Ela desceu
  para a frente do peito, logo abaixo do bico, que agora aparece inteiro.

## 3.3.2 — 17 de novembro de 2026

### Mudou

- **Novos símbolos do pica-pau** nos blocos azuis, a partir da nova referência da equipe: o pássaro
  agora é sólido (o desenho do logo, sem contorno) e não tem mais o quadrado de fundo. A parte de baixo
  do corpo se desfaz na cor da barra.
  - "Quem já resolveu um caso como o seu": lupa com um certinho, perto do bico;
  - "Chamar o mais próximo": raio, com linhas de velocidade;
  - "Você presta serviços?": maleta; "Voltar para o modo cliente": pessoa;
  - "Agendamentos": calendário; "Seguro e confiável": escudo.
- **"Seguro e confiável" foi para o fim da tela inicial**, num tamanho menor, no lugar do aviso de
  pagamento protegido (que agora está no texto do bloco e na janela que ele abre). "Agendamentos"
  ficou sozinho, na largura toda, logo abaixo de "Quem já resolveu um caso como o seu".

## 3.3.1 — 17 de novembro de 2026

### Mudou

- **Pica-pau mais suave nos blocos azuis** ("Quem já resolveu um caso como o seu", "Chamar o mais
  próximo", "Você presta serviços?" / "Voltar para o modo cliente", "Agendamentos" e "Seguro e
  confiável"). O contorno passou de quase preto para azul-marinho translúcido, que deixa a cor da barra
  aparecer; o rosto e o símbolo ficaram num branco levemente lilás; e a borda escura em volta do
  símbolo deu lugar a um respiro no desenho. Todos os quadrados agora têm o mesmo fundo claro.

## 3.3.0 — 17 de novembro de 2026

### Novo

- **Agendamento.** Na confirmação do pedido, a seção "Quando" oferece "Agora" ou "Agendar". Agendando,
  você escolhe o dia (próximos 7 dias) e o horário (8h às 18h, com pelo menos 2 horas de antecedência).
  O pagamento fica retido como nos outros pedidos.
  - O pedido nasce com o status "Agendado"; o profissional confirma o horário e a confirmação aparece
    no pedido e no chat.
  - No dia, o profissional sai a tempo de chegar na hora marcada e o acompanhamento no mapa começa
    sozinho.
  - Dá para remarcar (o profissional confirma de novo) ou cancelar com estorno integral até ele sair.
  - Na demonstração, "Simular o dia do serviço" adianta o pedido para o dia marcado.
- **Tela de Agendamentos** (Início > Agendamentos), com os próximos serviços e o passo a passo, e
  seção "Agendados" em Pedidos.
- **Blocos novos na tela inicial**, no estilo do pica-pau: "Agendamentos" (mostra o próximo horário
  marcado) e "Seguro e confiável", que abre um resumo das proteções: profissionais verificados,
  pagamento protegido, identificação na chegada, reputação dos dois lados e comprovantes autenticados.

### Mudou

- Com um pedido em andamento, tocar em "Solicitar" em outro profissional não leva mais de volta ao
  pedido atual: a confirmação abre já em "Agendar", para marcar o novo serviço para outro horário.
- Na confirmação do pedido, a linha "Atendimento imediato" virou "Rota mais curta"; o tempo de chegada
  aparece na seção "Quando".

## 3.2.0 — 17 de novembro de 2026

### Novo

- **Pica-pau nos blocos de destaque.** Os ícones de linha dos blocos azuis deram lugar à cabeça do
  pica-pau da marca, em contorno, com um símbolo branco no canto:
  - "Quem já resolveu um caso como o seu" (tela inicial): lupa;
  - "Chamar o mais próximo" (busca): alfinete de mapa;
  - "Você presta serviços?" (perfil): maleta, inteira dentro do quadrado; no modo profissional,
    "Voltar para o modo cliente" mostra uma pessoa.
- Os símbolos são desenhados em vetor a partir do mesmo desenho do logo (`ui.ppTile` em `js/ui.js`),
  então ficam nítidos em qualquer tela e não acrescentam arquivos.

## 3.1.0 — 17 de novembro de 2026

### Novo

- **Pica-pau nas categorias.** Os ícones de linha das categorias deram lugar a ilustrações do pica-pau
  fazendo cada serviço, na tela inicial e em "Todas as categorias". As imagens ficam em `img/categorias/`
  (WebP com fundo transparente, então funcionam no tema claro e no escuro).
- **Categoria Piscina**, com ilustração própria no mesmo estilo: limpeza e aspiração, tratamento de água
  verde, correção de pH e cloro, troca da areia do filtro e visita técnica. Dois profissionais de exemplo,
  com histórico de trabalhos, cursos e especialidades.
- A busca reconhece o vocabulário de piscina ("água verde", "turva", "cloro", "filtro da piscina",
  "bomba da piscina", "piscineiro") e as marcas Dancor, Sodramar e Nautilus.

### Mudou

- Os blocos das categorias ficaram maiores para a ilustração aparecer bem no celular.
- O banco de trabalhos de exemplo é recriado uma vez para incluir os trabalhos de piscina. Os trabalhos
  feitos no app são mantidos.

## 3.0.0 — 17 de novembro de 2026

Versão grande: as oito ideias priorizadas pela equipe para o FixUp. Os dados salvos da versão anterior
não são reaproveitados: o app começa com a demonstração nova.

### Novo

- **Tablet e computador de verdade.** A moldura de celular e o painel de apresentação saíram: o app ocupa
  a tela toda. A partir de 768 px a navegação vira uma barra lateral (com os nomes ao lado a partir de
  1280 px), as listas ficam em 2 colunas (e em 3 a partir de 1024 px), conversas e pedidos aparecem com a
  lista de um lado e o detalhe do outro, e os painéis viram janelas centralizadas.
- **Mascote Pica-Pau na interface.** Selo "Profissional Verificado FixUp", ilustração nos estados vazios,
  carregamento com o pica-pau bicando, marca nos títulos de seção e marca-d'água nos comprovantes.
- **Conta e segurança** (Perfil > Conta e segurança):
  - CPF com máscara `000.000.000-00`, conferência pelos dígitos verificadores e proibição de CPF repetido;
  - foto real do rosto obrigatória para contratar ou atender, com câmera ou galeria e o aviso
    "Foto de rosto real obrigatória para identificação e segurança presencial no momento do serviço";
  - a foto de cada parte aparece no cartão do atendimento, para as duas se reconhecerem na chegada;
  - reputação dos dois lados: o cliente avalia o profissional e o profissional avalia o cliente,
    informando se o pagamento e o combinado foram honrados;
  - cada CPF guarda `cpfStatus`, `unpaidDisputesCount` e `reputationScore`. Com 2 ocorrências de
    inadimplência, ou nota abaixo de 3,0 depois de 3 avaliações, contratar e atender ficam bloqueados,
    com uma janela que explica o motivo.
- **Perfil profissional completo.** O profissional edita resumo, anos de experiência, cursos técnicos
  (curso, instituição, ano e carga horária), especialidades, categorias atendidas e a galeria de
  portfólio. O cliente vê tudo em abas: Sobre, Cursos técnicos, Portfólio e Avaliações.
- **Fotos dos serviços nas avaliações.** Cliente e profissional podem anexar fotos de antes e depois ao
  avaliar. Cada avaliação mostra as miniaturas, e o perfil tem a seção "Fotos de Serviços Avaliados
  (Veracidade Comprovada)", com visualização em tela cheia que traz nota, cliente, data, comentário e o
  selo de serviço concluído pela FixUp.
- **Deslocamento com franquia de 15 km.** A distância é a da rota mais curta entre o profissional e o
  cliente. Até 15 km, a taxa de deslocamento é zero e o campo fica travado na proposta, com a explicação.
  Acima disso, o profissional pode cobrar uma taxa opcional de até R$ 2,50 por km excedente.
- **Comprovantes de pagamento e de recebimento**, com código de autenticação, data e hora, nomes e CPFs
  mascarados, descrição do serviço e o selo do pica-pau. Aparecem no chat ("Pagamento liquidado" e
  "Repasse liquidado"), no pedido, na carteira e no histórico de ganhos. Dá para baixar e imprimir
  (ou salvar em PDF) no site.

### Mudou

- **Preço cego.** Cada transação guarda o total pago pelo cliente, o líquido do profissional e a parte da
  plataforma, mas a tela do cliente mostra só o total e a do profissional, só o líquido. As linhas de
  comissão e de repasse saíram de todas as telas, e o profissional passa a informar nas propostas quanto
  quer receber.
- A taxa de deslocamento antiga (valor fixo mais valor por km, cobrada em qualquer distância) saiu.
- Perfis de exemplo com cursos técnicos, especialidades e fotos ilustrativas, sempre marcadas como tal.

## 2.2.0 — 14 de novembro de 2026

### Mudou

- O ícone da aba do navegador e a marca ao lado do aparelho agora usam o novo logo.

### Novo

- **Ícone para a tela inicial do iPhone** (`img/icone-180.png`), usado quando o site é adicionado à
  tela de início.
- **Prévia do link com o logo** ao compartilhar o site no WhatsApp e nas redes sociais
  (`img/icone-512.png`, com título e descrição).
- A ferramenta do logo (`ferramentas/logo`) também gera os ícones PNG.

## 2.1.0 — 14 de novembro de 2026

### Novo

- **Abertura animada com o novo logo.** Ao abrir o app, o logo se monta na tela azul: a casa se
  desenha, o pássaro sobe e dá duas bicadas na parede (com faíscas), a chave inglesa gira e encaixa
  e o nome FixUp aparece. Depois a tela se abre para o app com um zoom suave.
  - A abertura aparece enquanto o app carrega e sai quando a animação termina, em cerca de 2,5 segundos.
  - Um toque na tela pula a animação.
  - Com a opção de reduzir movimento do aparelho ligada, o logo aparece parado por um instante.
  - Para ver de novo: Perfil > Sobre o app > Ver a abertura de novo.
- **Logo em vetor** (`img/logo-fixup.svg`), nítido em qualquer tamanho.
- **Ferramenta do logo** (`ferramentas/logo`): gera o logo vetorial e a abertura a partir do PNG.
  Se o logo final mudar, basta trocar o PNG e rodar `npm run gerar`.

## 2.0.0 — 13 de novembro de 2026

O app passa a se chamar **FixUp**. Esta versão muda a forma de encontrar um profissional: em vez de
escolher só pela categoria, o cliente descreve o problema e o app mostra quem já resolveu casos parecidos.

### Novo

- **Busca por problema.** O cliente escreve com as próprias palavras, por exemplo “a fonte de energia
  da minha geladeira Electrolux quebrou”, e o app:
  - corrige erros de digitação (“gelareira” vira “geladeira”, “concertar” vira “consertar”);
  - entende do que se trata: aparelho, marca, peça, sintoma e tipo de serviço, e mostra isso na tela;
  - compara com o histórico de trabalhos de cada profissional, dando mais peso ao aparelho e à peça,
    e considera casos análogos (geladeira e freezer, “não liga” e “queimou”);
  - ordena quem tem mais experiência no problema, desempatando por avaliação, distância e disponibilidade;
  - mostra no cartão do profissional o trabalho mais parecido que ele já fez, quando foi e quanto custou.
- **Banco de trabalhos realizados.** Cada serviço concluído vira um registro com o problema, o aparelho,
  a marca, o modelo, o valor e a avaliação do cliente. O banco começa com 830 trabalhos de exemplo de 30
  profissionais e fica no IndexedDB do navegador. Serviços concluídos pelo app entram nele na hora.
- **Histórico no perfil do profissional.** Tipos de trabalho mais frequentes, trabalhos recentes, lista
  completa e, quando a pessoa chega pela busca, os casos parecidos com o dela em destaque.
- **Chat com proposta personalizada.** Cliente e profissional combinam escopo, prazo e valor. O
  profissional envia uma proposta; o cliente pode aceitar e pagar pelo app, recusar ou pedir desconto.
  O valor aceito fica retido até a conclusão, como em qualquer pedido.
  - No modo cliente, o profissional simulado lê a mensagem, consulta os trabalhos que já fez e monta a
    proposta, juntando mais de um serviço na mesma visita com desconto.
  - No modo profissional, há uma tela de conversas e um formulário de proposta que mostra quanto você
    recebe depois da comissão. Proposta aceita vira atendimento na tela inicial.
- **Modo noturno**, com três opções: automático (segue o aparelho), claro e escuro. O mapa também muda de tema.
- **Novas categorias:** Eletrodomésticos (geladeira, máquina de lavar, micro-ondas, fogão) e Eletrônicos
  (TV, celular, videogame, caixa de som), com cinco profissionais novos.
- **Novidades e banco no app:** em Perfil > Sobre o app há as notas de atualização e um resumo do banco de trabalhos.

### Mudou

- Nova identidade visual com a paleta azul do FixUp: `#0303B5`, `#0404E2`, `#4040FB`, `#6565FF` e `#8787FB`.
- A tela inicial pergunta “Qual problema você quer resolver hoje?” e traz exemplos de busca.
- A barra inferior do cliente ganhou a aba **Conversas**. A Carteira passou para o Perfil.
- O número de serviços e a nota de cada profissional agora são calculados a partir do banco de trabalhos.
- Os dados salvos da versão anterior não são reaproveitados: o app começa com a demonstração nova.

## 1.0.0 — 12 de novembro de 2026

Primeira versão, ainda com o nome **Servi**.

- Busca de profissionais por categoria e por palavra, em lista ou no mapa, com “Chamar o mais próximo”.
- GPS do aparelho, mapa do OpenStreetMap e rota pelas ruas até o endereço.
- Pagamento pelo app (Pix, cartão ou saldo) com o valor retido até a conclusão do serviço.
- Acompanhamento do profissional em tempo real, confirmação da conclusão e avaliação.
- Comprovante com a divisão do valor entre profissional e plataforma (8% de comissão, sem mensalidade).
- Modo profissional: ficar online, receber e aceitar solicitações, atender, ver ganhos e sacar via Pix.
- Versão publicada como página do Claude, com mapa ilustrativo e endereços de exemplo.
