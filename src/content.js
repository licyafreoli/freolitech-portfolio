/* Marcas e projetos: estrutura, cores, imagens e textos pt/en (es, de, fr e it ficam em i18n.js).
   `peek` é o trabalho que a lanterna ilumina dentro do card. */
export const SVG = {
  aurora: `<svg class="logo-aurora" viewBox="0 0 100 100" role="img" aria-label="Aurora Estúdio de Beleza">
    <circle cx="50" cy="50" r="46" fill="none" stroke="#a69c97" stroke-width="2.4"/>
    <text x="29" y="40" font-size="20" letter-spacing="2">AU</text>
    <text x="35" y="60" font-size="20" letter-spacing="2">RO</text>
    <text x="29" y="80" font-size="20" letter-spacing="2">RA</text>
    <text class="sub" x="58" y="73">estúdio</text>
    <text class="sub" x="58" y="81">de beleza</text></svg>`,
  cm: `<svg class="logo-cm" viewBox="0 0 100 100" role="img" aria-label="CM Pisos">
    <text class="cm" x="50" y="54" font-size="27" text-anchor="middle">CM</text>
    <line x1="34" y1="61" x2="66" y2="61" stroke="rgba(255,255,255,.35)" stroke-width=".6"/>
    <text class="pisos" x="51.5" y="71" font-size="7.6" text-anchor="middle">PISOS</text></svg>`
};


export const works = [
  { id:'fruttiva', peek:'fruttiva', name:'Fruttiva', group:'identity', wide:true, tint:'#3a5a8a',
    seal:{src:'fruit-logo', bg:'#191731', contain:true, pad:'4%'},
    palette:['#0a2a40','#f42d27','#c99a4b','#f1ede5'],
    kind:{pt:'Identidade visual',en:'Visual identity'},
    intro:{pt:'Uma identidade guiada pela fruta, com o calor do Ceará.',en:'A fruit-led identity with the warmth of Ceará.'},
    brief:{pt:'Construir uma linguagem visual reconhecível em torno do nome Fruttiva.',en:'Build a recognizable visual language around the Fruttiva name.'},
    detail:{pt:'O logotipo une uma serifa fina a um símbolo de fruta ilustrado. O azul-marinho profundo dá uma base consistente ao vermelho, ao ocre e aos motivos ilustrados em toda a identidade.',en:'The wordmark pairs a fine serif with an illustrated fruit symbol. Deep navy gives the red, ochre and illustrated motifs a consistent ground across the identity.'},
    items:{pt:'Logotipo, ilustrações de frutas, paleta de cores e guia de identidade.',en:'Wordmark, fruit illustrations, color palette and identity guide.'},
    views:[
      ['fruit-logo',{pt:'Logotipo',en:'Wordmark'},{pt:'A serifa fina e a fruta ilustrada dividem o mesmo fundo azul-marinho.',en:'The fine serif and illustrated fruit share a deep navy ground.'}],
      ['fruit-icons',{pt:'Símbolos',en:'Symbols'},{pt:'Os motivos de fruta ocupam uma grade quente. Cada um tem uma silhueta própria e um pequeno conjunto de marcas repetidas.',en:'The fruit motifs sit on a warm grid. Each uses a different silhouette and a small set of repeated marks.'}],
      ['fruit-palette',{pt:'Paleta',en:'Palette'},{pt:'O azul-marinho ancora a identidade. Vermelho e ocre carregam o calor das ilustrações.',en:'Navy anchors the identity. Red and ochre carry the warmth of the fruit illustrations.'}],
      ['fruttiva',{pt:'Quadro completo',en:'Full board'},{pt:'O quadro original reúne logotipo, ilustrações, paleta e aplicações.',en:'The original identity board brings together the wordmark, illustrations, palette and applications.'}]
    ]},
  { id:'cm-pisos', peek:'cm-site', name:'CM Pisos', group:'web', wide:true, tint:'#8a7a66',
    seal:{svg:'cm', bg:'#1e1c1a'},
    palette:['#1e1c1a','#50483f','#e9e4dc','#ffffff'],
    kind:{pt:'Site e catálogo de produtos',en:'Website & product catalog'},
    intro:{pt:'Um catálogo digital pesquisável para uma empresa de pisos e carpetes.',en:'A searchable digital catalog for a flooring business.'},
    brief:{pt:'Levar o visitante da navegação pelas opções de piso até um pedido comercial.',en:'Help visitors move from browsing flooring options to a commercial inquiry.'},
    detail:{pt:'Busca, filtros e paginação organizam o catálogo. Uma seção de perguntas frequentes e um canal de contato comercial apoiam o próximo passo depois que o visitante encontra um produto.',en:'Search, filters and pagination organize the catalog. A frequently asked questions section and a sales contact route support the next step after a visitor finds a product.'},
    items:{pt:'Site responsivo, catálogo de produtos, FAQ e contato comercial. Feito com HTML, CSS e JavaScript.',en:'Responsive website, product catalog, FAQ and commercial contact. Built with HTML, CSS and JavaScript.'},
    links:[['https://licyafreoli.github.io/cmpisos/',{pt:'Visitar o site',en:'Visit the website'}]],
    views:[
      ['cm-site',{pt:'Desktop',en:'Desktop'},{pt:'A página inicial traz as fotos de pisos, o catálogo e os links de orçamento já na primeira tela.',en:'The published homepage brings the flooring photography, catalogue and quotation links into the first screen.'}],
      ['cm-phone',{pt:'Celular',en:'Mobile'},{pt:'Em telas estreitas, o título quebra em linhas e as duas ações principais ficam empilhadas ao alcance do polegar.',en:'On a narrow screen, the headline wraps and the two primary actions stack within reach.'}],
      ['cm',{pt:'Capa',en:'Cover'},{pt:'A fotografia do corredor apresenta os materiais de piso em um ambiente instalado.',en:'The corridor photograph introduces the flooring materials through an installed setting.'}]
    ]},
  { id:'reis', peek:'reis', name:'Reis Marcas e Patentes', group:'identity', tint:'#d2b171',
    seal:{src:'logos/reis', bg:'#333333', contain:true, pad:'6%'},
    palette:['#333333','#cccccc','#d2b171'],
    kind:{pt:'Branding e conteúdo social',en:'Branding & social content'},
    intro:{pt:'Identidade gráfica para um escritório de marcas e patentes.',en:'A graphic identity for a trademark and patent office.'},
    brief:{pt:'Dar a uma marca de serviços profissionais uma presença reconhecível no impresso e nas redes.',en:'Give a professional services brand a recognizable presence across print and social media.'},
    detail:{pt:'O monograma nasce da inicial R e remete ao ® do registro. Ele atravessa aplicações claras e escuras, e um dourado contido conecta papelaria, posts e amostras da identidade.',en:'The monogram grows from the initial R and nods to the ® of registration. It carries through dark and light applications, and a restrained gold connects the stationery, posts and identity samples.'},
    items:{pt:'Aplicações da identidade, paleta da marca e artes para redes sociais.',en:'Identity applications, brand palette and social media artwork.'},
    links:[['https://instagram.com/reismarcasepatentes',{pt:'Ver o perfil da marca',en:'View the brand profile'}]],
    views:[
      ['reis-mark',{pt:'Monograma',en:'Monogram'},{pt:'O símbolo nasce da inicial R e remete ao ® do registro — a área de atuação do escritório.',en:'The registered-mark motif connects the initial R to the office’s area of practice.'}],
      ['reis-pattern',{pt:'Padrão',en:'Pattern'},{pt:'O monograma repetido transforma a identidade em superfície.',en:'A repeated monogram turns the identity into a surface pattern.'}],
      ['reis-gold',{pt:'Aplicação dourada',en:'Gold application'},{pt:'A marca escura sobre o dourado inverte o contraste da versão principal.',en:'A dark wordmark on gold reverses the contrast of the primary mark.'}],
      ['reis',{pt:'Quadro completo',en:'Full board'},{pt:'O quadro original mostra a identidade em papelaria, sinalização e impressos.',en:'The original portfolio board shows the identity in stationery, signage and print applications.'}]
    ]},
  { id:'reis-app', name:'Reis Project', group:'web', tint:'#6f9ce4',
    seal:{src:'reis-logo', bg:'#efeade', contain:true, pad:'9%'},
    palette:['#efeade','#333333','#d2b171'],
    kind:{pt:'Aplicativo colaborativo',en:'Collaborative application'},
    intro:{pt:'Uma visão compartilhada do andamento dos processos de um escritório de marcas.',en:'A shared view of case progress for a trademark office.'},
    brief:{pt:'Conectar clientes, equipe e parceiros em um único aplicativo multiplataforma.',en:'Connect clients, staff and partners through one cross-platform application.'},
    detail:{pt:'O projeto inclui cadastro, autenticação, perfis e acompanhamento visual dos processos. Licya mantém o repositório original da equipe e uma entrega consolidada.',en:'The project includes registration, authentication, profiles and visual case tracking. Licya lists the original team project and a consolidated delivery.'},
    items:{pt:'Aplicativo colaborativo em Flutter e Dart. Repositório original da equipe e código consolidado.',en:'Collaborative Flutter and Dart application. Original team repository and consolidated source.'},
    links:[['https://github.com/vinicius05-lab/ReisProject',{pt:'Repositório da equipe',en:'Team repository'}],['https://github.com/licyafreoli/ReisProject-master',{pt:'Código consolidado',en:'Consolidated source'}]],
    views:[['reis-logo',{pt:'Marca',en:'Brand'},{pt:'A marca Reis identifica a organização por trás do aplicativo.',en:'The Reis brand identifies the organization behind the application.'}]]},
  { id:'aurora', peek:'aurora', name:'Aurora Estúdio de Beleza', group:'content', tint:'#c7beba',
    seal:{svg:'aurora', bg:'#cfc7c3'},
    palette:['#cfc7c3','#8b7f79','#4c4440','#ffffff'],
    kind:{pt:'Beleza · Conteúdo social',en:'Beauty · Social content'},
    intro:{pt:'Presença nas redes para um estúdio de beleza.',en:'A social presence for a beauty studio.'},
    brief:{pt:'Levar as pessoas e os serviços do estúdio para o feed.',en:'Bring the people and services of the studio into its social feed.'},
    detail:{pt:'O quadro reúne equipe, tratamentos e vídeos curtos. Tratamentos tipográficos recorrentes dão ar de família a posts visualmente diferentes.',en:'The portfolio board places staff, treatments and short-form video together. Recurring type treatments give visually different posts a family resemblance.'},
    items:{pt:'Identidade visual e conteúdo para redes sociais.',en:'Visual identity and social media content.'},
    links:[['https://instagram.com/auroraestudiodebeleza',{pt:'Ver o perfil do estúdio',en:'View the studio profile'}]],
    views:[['aurora',{pt:'Feed',en:'Feed'},{pt:'Equipe, tratamentos e vídeos curtos reunidos no feed do estúdio.',en:'Staff, treatments and short-form video gathered in the studio feed.'}]]},
  { id:'meta', peek:'meta', name:'Meta Hair Clinic', group:'content', tint:'#6f9ce4',
    seal:{src:'logos/meta', bg:'#000000'},
    palette:['#000000','#ffffff','#2b2f36'],
    kind:{pt:'Cabelo · Conteúdo social',en:'Hair care · Social content'},
    intro:{pt:'Conteúdo editorial para uma clínica especializada em transplante capilar.',en:'Editorial content for a specialist hair transplant clinic.'},
    brief:{pt:'Apresentar os serviços da clínica em um feed consistente.',en:'Present the clinic’s hair services in a consistent social feed.'},
    detail:{pt:'Layouts escuros, fotos em close e tipografia de alto contraste ligam as imagens de tratamento às conversas sobre os serviços da clínica.',en:'Dark layouts, close-up photography and high-contrast typography connect treatment imagery to conversations about the clinic’s services.'},
    items:{pt:'Layouts e conteúdo visual para redes sociais.',en:'Social media layouts and visual content.'},
    links:[['https://instagram.com/metahairclinic',{pt:'Ver o perfil da clínica',en:'View the clinic profile'}]],
    views:[['meta',{pt:'Feed',en:'Feed'},{pt:'Layouts escuros e tipografia de alto contraste no feed da clínica.',en:'Dark layouts and high-contrast typography across the clinic feed.'}]]},
  { id:'grupo', peek:'grupo', name:'Grupo Prioridade', group:'content', tint:'#c49a52',
    seal:{src:'logos/grupo', bg:'#000000'},
    palette:['#0a0a0a','#c49a52','#ffffff'],
    kind:{pt:'Serviços · Conteúdo social',en:'Services · Social content'},
    intro:{pt:'Comunicação nas redes para um grupo de segurança e facilities.',en:'Social communication for a security and facilities group.'},
    brief:{pt:'Mostrar as pessoas e os serviços por trás de uma operação.',en:'Show the people and services behind an operational business.'},
    detail:{pt:'O quadro combina registros em campo, imagens da equipe e o tratamento escuro e dourado da marca — uma voz editorial reconhecível para uma empresa de serviços.',en:'The board combines on-site footage, team imagery and the brand’s dark and gold treatment, giving a service business a recognizable editorial voice.'},
    items:{pt:'Artes para redes sociais e conteúdo focado em serviços.',en:'Social media artwork and service-focused content.'},
    links:[['https://instagram.com/grupoprioridade',{pt:'Ver o perfil do grupo',en:'View the group profile'}]],
    views:[['grupo',{pt:'Feed',en:'Feed'},{pt:'Registros em campo, equipe e a marca dourada no feed do grupo.',en:'On-site footage, team and the gold mark across the group feed.'}]]},
  { id:'aguas', peek:'aguas', name:'Águas Clara', group:'content', tint:'#3970dd',
    seal:{src:'logos/aguas', bg:'#3970dd'},
    palette:['#3970dd','#ffffff','#0b1220'],
    kind:{pt:'Estratégia social e criação de perfil',en:'Social strategy & profile setup'},
    intro:{pt:'Uma presença no Instagram construída do zero para verificação técnica de águas.',en:'An Instagram presence built from the ground up for technical water inspection.'},
    brief:{pt:'Estruturar um novo perfil e planejar seu conteúdo.',en:'Structure a new social profile and plan its content.'},
    detail:{pt:'O registro do projeto documenta a configuração do perfil e o conteúdo em vídeo curto. A prévia mostra a conta e exemplos do feed.',en:'The project record documents the profile setup and short-form content. The preview shows the account and examples from its feed.'},
    items:{pt:'Estrutura de perfil, estratégia de conteúdo e conteúdo orgânico.',en:'Profile structure, content strategy and organic social content.'},
    links:[['https://www.instagram.com/aguasclarapiscina/reels/',{pt:'Ver os reels',en:'View the reels'}]],
    views:[['aguas',{pt:'Perfil e feed',en:'Profile & feed'},{pt:'O perfil estruturado e exemplos de vídeos curtos do feed.',en:'The structured profile and short-form examples from the feed.'}]]}
];
