export type Post = {
  slug: string
  title: string
  /** Title tag curto (~60 caracteres) para <title>/OG/Twitter. Se ausente, usa `title`. */
  metaTitle?: string
  excerpt: string
  content: string
  date: string
  category: string
  readTime: string
  author: string
  image: string
  /** Perguntas frequentes: aparecem no fim do artigo e nos dados estruturados. */
  faq?: { question: string; answer: string }[]
}

export const posts: Post[] = [
  {
    slug: 'quanto-custa-um-site-profissional-em-2026',
    title: 'Quanto custa um site profissional em 2026? O que define o preço',
    metaTitle: 'Quanto Custa um Site Profissional em 2026?',
    excerpt:
      'O preço de um site depende do escopo. Veja os seis fatores que formam o valor, o que informar no pedido de orçamento e como comparar propostas.',
    date: '2026-12-30',
    category: 'Guias',
    readTime: '5 min',
    author: 'Equipe Codelabz',
    image: '/banner-blog-preco-site.png',
    content: `
      <p><strong>Não existe um preço único para um site profissional: o valor depende do escopo.</strong> O que mais pesa é a quantidade de telas diferentes, o nível de personalização do design, as integrações com outros sistemas e o suporte depois da entrega. Por isso, dois orçamentos para o "mesmo site" podem ser muito distantes, e os dois podem estar corretos.</p>
      <p>Este guia mostra o que entra nessa conta e como comparar propostas de forma justa.</p>

      <h2>O que define o preço de um site?</h2>
      <p>Seis partes formam o valor de um projeto:</p>
      <ul>
        <li><strong>Design:</strong> organizar o conteúdo e desenhar telas próprias exige mais trabalho do que adaptar um modelo pronto.</li>
        <li><strong>Desenvolvimento:</strong> cada tela diferente, formulário ou área com login acrescenta horas de construção e de testes.</li>
        <li><strong>Integrações:</strong> pagamento, CRM, ERP e WhatsApp precisam ser conectados e testados um a um.</li>
        <li><strong>SEO técnico:</strong> velocidade, estrutura de títulos, endereços claros e dados estruturados ajudam o site a ser encontrado.</li>
        <li><strong>Hospedagem e domínio:</strong> são custos recorrentes, que podem ou não estar na proposta.</li>
        <li><strong>Manutenção:</strong> atualizações, cópias de segurança e ajustes continuam depois da publicação.</li>
      </ul>

      <h2>Qual tipo de site exige mais investimento?</h2>
      <p>Em geral, quanto mais regras o site precisa seguir, maior é o trabalho:</p>
      <table>
        <thead><tr><th>Tipo de projeto</th><th>Complexidade</th><th>O que mais pesa no valor</th></tr></thead>
        <tbody>
          <tr><td>Landing page</td><td>Menor</td><td>Texto, design e formulário de uma única página</td></tr>
          <tr><td>Site institucional</td><td>Menor a média</td><td>Número de telas diferentes e produção de conteúdo</td></tr>
          <tr><td>E-commerce</td><td>Média a alta</td><td>Catálogo, pagamento, frete e gestão de pedidos</td></tr>
          <tr><td>Sistema sob medida</td><td>Alta</td><td>Regras do negócio, permissões e integrações</td></tr>
        </tbody>
      </table>
      <p>Veja o que entra em cada modalidade na página de <a href="/servicos">serviços</a>.</p>

      <h2>O que informar para receber um orçamento preciso?</h2>
      <ol>
        <li>O objetivo do site: gerar contatos, vender ou apresentar a empresa.</li>
        <li>As páginas ou funções que não podem faltar.</li>
        <li>Os sistemas que precisam se conectar a ele.</li>
        <li>Se textos, fotos e identidade visual já existem.</li>
        <li>O prazo desejado e quem vai atualizar o site depois.</li>
      </ol>

      <h2>Por que o site mais barato pode sair caro?</h2>
      <p>O valor da criação é só parte da conta. Some hospedagem, manutenção, correções e a chance de precisar refazer o projeto. Uma proposta menor pode ser ótima para um site simples, desde que esteja claro o que ficou de fora.</p>

      <h2>Freelancer ou software house?</h2>
      <p>Um bom freelancer pode atender muito bem uma landing page ou um projeto pontual. Uma software house costuma fazer mais sentido quando o site gera receita, se integra a outros sistemas ou precisa de suporte contínuo. Nos dois casos, veja trabalhos já entregues e combine por escrito como será o suporte.</p>

      <h2>Como comparar duas propostas?</h2>
      <ul>
        <li>As duas incluem as mesmas páginas e funções?</li>
        <li>Hospedagem, domínio e manutenção estão no valor?</li>
        <li>O SEO técnico faz parte da entrega?</li>
        <li>Quem fica com o código e os acessos?</li>
        <li>O que acontece se algo parar de funcionar?</li>
      </ul>
      <p>Na Codelabz, cada orçamento é feito a partir do escopo do projeto. <a href="/contato">Conte o que você precisa</a> ou veja <a href="/projetos">projetos que já entregamos</a>.</p>
    `,
    faq: [
      {
        question: 'Quanto custa um site profissional em 2026?',
        answer:
          'Depende do escopo. O valor varia conforme a quantidade de telas, o design, as integrações e o suporte incluído. Um orçamento confiável parte da descrição do que o site precisa fazer.',
      },
      {
        question: 'Quanto tempo leva para fazer um site?',
        answer:
          'Também depende do escopo e da rapidez com que o conteúdo é enviado e aprovado. Como exemplo, a versão final do site da Patrono Jr., feito pela Codelabz, ficou pronta em menos de duas semanas, segundo a cliente. Lojas virtuais e sistemas costumam levar mais tempo.',
      },
      {
        question: 'Por que um e-commerce custa mais que um site institucional?',
        answer:
          'Porque, além de apresentar a empresa, ele precisa de catálogo, carrinho, pagamento, cálculo de frete e gestão de pedidos, e cada parte precisa ser integrada e testada.',
      },
      {
        question: 'Existe custo depois que o site fica pronto?',
        answer:
          'Sim. Domínio e hospedagem são recorrentes, e a manutenção varia conforme o projeto. Pergunte antes de contratar o que já está incluído na proposta.',
      },
    ],
  },
  {
    slug: 'agencia-de-criacao-de-sites-em-balneario-camboriu',
    title: 'Criação de sites em Balneário Camboriú: como escolher a agência',
    metaTitle: 'Criação de Sites em Balneário Camboriú: Como Escolher',
    excerpt:
      'Seis critérios para escolher uma agência de criação de sites em Balneário Camboriú e região, com as perguntas para fazer antes de contratar.',
    date: '2026-12-30',
    category: 'Guias',
    readTime: '4 min',
    author: 'Equipe Codelabz',
    image: '/banner-blog-agencia-bc.png',
    content: `
      <p><strong>Para escolher uma agência de criação de sites em Balneário Camboriú, compare seis pontos: portfólio, processo, tecnologia, proposta, SEO técnico e suporte.</strong> Peça para ver sites que já estão no ar e exija o escopo por escrito antes de falar em preço.</p>
      <p>O guia vale para empresas de Balneário Camboriú, Camboriú, Itajaí, Itapema e região. Ele foi escrito pela Codelabz, que presta esse serviço na cidade, mas os critérios servem para avaliar qualquer fornecedor, inclusive nós.</p>

      <h2>O que perguntar antes de contratar?</h2>
      <table>
        <thead><tr><th>Critério</th><th>Pergunta</th><th>Bom sinal</th></tr></thead>
        <tbody>
          <tr><td>Portfólio</td><td>Posso abrir sites que vocês entregaram?</td><td>Projetos no ar, rápidos e bons no celular</td></tr>
          <tr><td>Processo</td><td>Quais são as etapas?</td><td>Etapas claras, com momentos de aprovação</td></tr>
          <tr><td>Tecnologia</td><td>Por que essa ferramenta?</td><td>Uma explicação ligada ao seu caso</td></tr>
          <tr><td>Proposta</td><td>O que está e o que não está incluído?</td><td>Escopo por escrito</td></tr>
          <tr><td>SEO técnico</td><td>Já faz parte da entrega?</td><td>Resposta direta, com itens definidos</td></tr>
          <tr><td>Suporte</td><td>O que acontece depois da publicação?</td><td>Canal e condições combinados</td></tr>
        </tbody>
      </table>

      <h2>Quais erros evitar?</h2>
      <ul>
        <li>Escolher só pelo menor preço, sem comparar o que cada proposta inclui.</li>
        <li>Não perguntar quem ficará com o domínio, o código e os acessos.</li>
        <li>Deixar o SEO para depois, quando mudar a estrutura dá mais trabalho.</li>
        <li>Começar sem definir quem vai produzir textos e fotos.</li>
      </ul>

      <h2>O que muda para uma empresa local?</h2>
      <p>Quem procura um serviço na região costuma incluir a cidade na busca. Por isso, o site deve dizer com clareza o que a empresa faz e onde atende. Também vale manter nome, endereço e telefone iguais no site e no Perfil da Empresa no Google.</p>

      <h2>Como a Codelabz trabalha em Balneário Camboriú?</h2>
      <p>A Codelabz é uma software house de Balneário Camboriú que desenvolve sites, e-commerces e sistemas sob medida, para a região e para outros lugares do Brasil. O trabalho segue quatro etapas: descoberta, interface e protótipo, desenvolvimento e entrega.</p>
      <p>Você pode avaliar pelos critérios acima: veja os <a href="/projetos">projetos entregues</a>, confira os <a href="/servicos">serviços</a> ou <a href="/contato">conte o que sua empresa precisa</a>. Se a dúvida for preço, leia <a href="/blog/quanto-custa-um-site-profissional-em-2026">o que define o custo de um site</a>.</p>
    `,
    faq: [
      {
        question: 'Quanto custa criar um site em Balneário Camboriú?',
        answer:
          'O valor varia de projeto para projeto, conforme as telas, o design, as integrações e o suporte. Peça uma proposta com o escopo por escrito para comparar fornecedores.',
      },
      {
        question: 'Vale a pena contratar uma agência local?',
        answer:
          'Uma agência local facilita reuniões presenciais e conhece melhor a região. Mesmo assim, portfólio, processo e suporte pesam mais do que o endereço.',
      },
      {
        question: 'A Codelabz atende empresas de fora de Balneário Camboriú?',
        answer: 'Sim. A Codelabz fica em Balneário Camboriú (SC) e trabalha com clientes em todo o Brasil e no exterior.',
      },
    ],
  },
  {
    slug: 'rafa-helena-arquitetura-caso-de-sucesso',
    title: 'Rafa Helena Arquitetura: um site que transforma portfólio em captação de clientes',
    metaTitle: 'Site para Arquitetos: o Case Rafa Helena',
    excerpt:
      'Como a Codelabz transformou o portfólio disperso da arquiteta Rafa Helena em um site rápido e otimizado para SEO, pensado para gerar contato com clientes.',
    date: '2026-06-25',
    category: 'Cases de Sucesso',
    readTime: '5 min',
    author: 'Equipe Codelabz',
    image: '/banner-rafa.png',
    content: `
      <p>Para escritórios de arquitetura, o site costuma ser o primeiro contato do cliente com o trabalho do profissional. Foi com esse objetivo que desenvolvemos o site institucional da arquiteta Rafa Helena: transformar um portfólio disperso em uma vitrine digital.</p>

      <h2>O desafio</h2>
      <p>Antes do projeto, os trabalhos da Rafa Helena estavam espalhados entre redes sociais e materiais físicos, sem um lugar central que reunisse cases, diferenciais e formas de contato. O objetivo era uma experiência fluida, com carregamento rápido e navegação intuitiva em qualquer dispositivo. Veja também os <a href="/servicos">serviços de criação de sites</a> que aplicamos nesse tipo de projeto.</p>

      <h2>A solução da Codelabz</h2>
      <p>Desenvolvemos uma galeria de projetos responsiva, otimizamos as imagens para carregamento rápido sem perder qualidade visual, e aplicamos boas práticas de SEO técnico — marcação semântica de títulos, dados estruturados e meta tags específicas para cada seção do site.</p>

      <h2>Resultado</h2>
      <p>O site passou a funcionar como ferramenta ativa de captação, com o portfólio apresentado de forma organizada e contato direto via WhatsApp em qualquer página. Na avaliação da própria cliente:</p>

      <blockquote>"Meu site de arquitetura ficou excelente! Do jeito que eu queria, super recomendo!!" — Rafaela Helena, arquiteta</blockquote>

      <p>Quer ver outros projetos com esse mesmo cuidado de portfólio e performance? Conheça mais no nosso <a href="/projetos">portfólio de projetos</a>.</p>
    `,
  },
  {
    slug: 'lovegoods-ecommerce-foco-em-conversao',
    title: 'Lovegoods: como construímos um e-commerce com foco real em conversão',
    metaTitle: 'Case Lovegoods: E-commerce Focado em Conversão',
    excerpt:
      'Veja como a Codelabz estruturou o e-commerce da Lovegoods com catálogo filtrável, checkout enxuto e integrações que reduzem abandono de carrinho.',
    date: '2026-05-10',
    category: 'E-commerce',
    readTime: '6 min',
    author: 'Equipe Codelabz',
    image: '/banner-lovegoods.png',
    content: `
      <p>A Lovegoods, especializada em presentes criativos e colecionáveis, precisava de uma loja virtual construída do zero para vender online — não uma adaptação de plataforma genérica. Desenvolvemos o e-commerce da marca com foco em cada etapa da jornada de compra, do catálogo ao checkout.</p>

      <h2>O desafio</h2>
      <p>Um catálogo de presentes e colecionáveis precisa funcionar bem tanto para quem já sabe o que procura quanto para quem está só explorando. A loja também precisava nascer pensada para mobile desde o início, já que é por ali que passa a maior parte do tráfego de e-commerce. Veja como estruturamos esse tipo de projeto nos nossos <a href="/servicos">serviços de e-commerce</a>.</p>

      <h2>Catálogo filtrável e experiência mobile</h2>
      <p>Estruturamos filtros de produto rápidos, imagens otimizadas em formato moderno e um layout que prioriza a leitura em telas pequenas sem perder informações relevantes para a decisão de compra.</p>

      <h2>Integrações de pagamento e logística</h2>
      <p>Integramos gateways de pagamento confiáveis e serviços de cálculo de frete em tempo real, reduzindo o abandono de carrinho por falta de transparência nos custos finais da compra.</p>

      <h2>Resultado</h2>
      <p>O resultado foi um checkout mais curto, com menos etapas de fricção, e uma experiência de compra consistente entre desktop e mobile — construída do zero para converter, não adaptada depois. Confira outros projetos de e-commerce que já entregamos <a href="/projetos">no nosso portfólio</a>.</p>
    `,
  },
  {
    slug: 'fidliz-programa-de-fidelizacao-digital',
    title: 'Fidliz: substituindo cartões físicos por um programa de fidelização 100% digital',
    excerpt:
      'Como desenvolvemos a plataforma mobile-first da Fidliz, permitindo que clientes acumulem pontos direto pelo celular, sem depender de cartões físicos.',
    date: '2026-03-20',
    category: 'Sistemas Web',
    readTime: '4 min',
    author: 'Equipe Codelabz',
    image: '/banner-fidliz.png',
    content: `
      <p>Cartões físicos de fidelidade se perdem, rasgam e são facilmente esquecidos em casa. Foi pensando em resolver esse problema que desenvolvemos a Fidliz, uma plataforma digital de fidelização pensada para ser mobile-first.</p>

      <h2>Um sistema pensado para o dia a dia do lojista</h2>
      <p>Criamos um dashboard administrativo simples, onde o lojista parceiro consegue gerenciar pontos, regras de fidelização e campanhas sem depender de suporte técnico constante.</p>

      <h2>Notificações e retenção</h2>
      <p>Implementamos notificações que avisam o cliente sobre pontos acumulados e recompensas disponíveis, incentivando o retorno à loja parceira e fortalecendo o relacionamento entre marca e consumidor.</p>

      <h2>Resultado</h2>
      <p>Hoje, os parceiros da Fidliz contam com uma ferramenta de retenção de clientes moderna, sem custos de impressão de cartões e com dados centralizados sobre o comportamento de compra do público.</p>
    `,
  },
  {
    slug: 'minha-prova-sistema-de-avaliacoes-unidavi',
    title: 'Minha Prova: como estruturamos o sistema de aplicação de provas da UNIDAVI',
    metaTitle: 'Minha Prova: Sistema de Provas Online da UNIDAVI',
    excerpt:
      'Como a Codelabz criou o Minha Prova, sistema da UNIDAVI para criar, aplicar e corrigir provas online com banco de questões e alternativas embaralhadas.',
    date: '2026-02-08',
    category: 'Sistemas Web',
    readTime: '5 min',
    author: 'Equipe Codelabz',
    image: '/banner-minha-prova.png',
    content: `
      <p>Aplicar provas em papel dificulta reaproveitar questões entre turmas e obriga o professor a corrigir tudo manualmente. Para a <a href="https://www.unidavi.edu.br" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:6px;text-decoration:none;"><img src="/logo-unidavi.png" alt="Logo UNIDAVI" style="display:inline-block;height:22px;width:auto;vertical-align:middle;margin:0;" />UNIDAVI</a>, instituição de ensino superior de Rio do Sul (SC), desenvolvemos o Minha Prova: um sistema acadêmico onde professores montam um banco de questões e aplicam provas digitalmente, turma por turma.</p>

      <h2>Como o professor usa o sistema</h2>
      <p>O acesso é feito por login institucional com Google. Na tela inicial, o professor vê as turmas em que está vinculado; dentro de cada turma, acompanha as provas já cadastradas — com status de liberação — e a lista de participantes.</p>

      <h2>Banco de questões reutilizável</h2>
      <p>As questões ficam centralizadas em um banco único, organizadas por curso, disciplina, autor e status. Isso permite montar uma prova nova selecionando questões já cadastradas, em vez de reescrever tudo a cada aplicação. Na criação da prova, o professor escolhe as questões e visualiza uma pré-visualização antes de liberar.</p>

      <h2>A prova na visão do aluno</h2>
      <p>Do lado do aluno, as alternativas de cada questão aparecem embaralhadas — cada aluno vê uma ordem diferente — e as respostas são marcadas por botões de rádio, com um botão de finalizar ao final da prova.</p>

      <h2>Arquitetura técnica</h2>
      <p>A API foi construída em Node.js com Fastify, Prisma e PostgreSQL; o frontend em Next.js, com autenticação via next-auth. É a mesma stack que usamos em <a href="/servicos">sistemas sob medida</a> quando o projeto pede performance e integração direta com login institucional.</p>

      <p>Veja outros sistemas que desenvolvemos para instituições de ensino <a href="/projetos">no nosso portfólio</a>.</p>
    `,
  },
  {
    slug: 'minha-reserva-sistema-de-reservas-unidavi',
    title: 'Minha Reserva: como estruturamos o sistema de reservas de salas da UNIDAVI',
    metaTitle: 'Minha Reserva: Sistema de Reservas da UNIDAVI',
    excerpt:
      'Como a Codelabz criou o Minha Reserva, sistema da UNIDAVI para gerenciar reservas de salas e equipamentos por local, período e nível de acesso.',
    date: '2025-12-15',
    category: 'Sistemas Web',
    readTime: '5 min',
    author: 'Equipe Codelabz',
    image: '/banner-minha-reserva.png',
    content: `
      <p>Coordenar reserva de salas, Chromebooks, projetores e caixas de som entre vários prédios e laboratórios fica difícil de controlar manualmente. Para a <a href="https://www.unidavi.edu.br" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:6px;text-decoration:none;"><img src="/logo-unidavi.png" alt="Logo UNIDAVI" style="display:inline-block;height:22px;width:auto;vertical-align:middle;margin:0;" />UNIDAVI</a>, instituição de ensino superior de Rio do Sul (SC), desenvolvemos o Minha Reserva: um sistema que centraliza pessoas, equipamentos, salas e reservas por localização.</p>

      <h2>Acesso e visão geral</h2>
      <p>A autenticação é feita por código de mentor e senha. Depois do login, um menu único reúne todas as áreas de gerenciamento do sistema — reservas, salas, equipamentos, pessoas e permissões.</p>

      <h2>Calendário de reservas</h2>
      <p>As reservas aparecem em um calendário organizado por dia e período, com abas separando pedidos, itens já entregues, recolhidos e cancelados. Criar uma nova reserva é feito escolhendo pessoa, sala e período — sem depender de planilha ou controle por WhatsApp.</p>

      <h2>Salas, equipamentos e períodos configuráveis</h2>
      <p>Salas e equipamentos ficam em listagens paginadas, com os equipamentos organizados por tipo — Chromebooks, caixas de som, projetores, entre outros. Os períodos disponíveis (matutino, vespertino, noturno) também podem ser personalizados conforme a necessidade de cada unidade.</p>

      <h2>Controle de acesso por pessoa e local</h2>
      <p>Cada pessoa tem cargo e status de ativo no sistema, e os cargos definem se aquele perfil tem acesso administrativo. Além disso, o acesso pode ser configurado por localização — prédios, laboratórios e biblioteca podem ter permissões diferentes para os mesmos usuários.</p>

      <h2>Arquitetura técnica</h2>
      <p>A API foi construída em Node.js com Express, TypeORM e PostgreSQL; o painel administrativo em React com Material UI. Projetos assim combinam bem com nossos <a href="/servicos">serviços de desenvolvimento de sistemas</a>, especialmente quando envolvem múltiplos níveis de permissão.</p>

      <p>Confira outros sistemas internos que já desenvolvemos <a href="/projetos">no nosso portfólio</a>.</p>
    `,
  },
  {
    slug: 'patrono-jr-consultoria-juridica-caso-de-sucesso',
    title: 'Patrono Jr.: um site institucional para transmitir credibilidade jurídica',
    metaTitle: 'Case Patrono Jr.: Site para Consultoria Jurídica',
    excerpt:
      'Como a Codelabz desenvolveu o site institucional da Patrono Jr., empresa júnior de Direito da UESC, com visual sofisticado para transmitir credibilidade.',
    date: '2026-08-14',
    category: 'Cases de Sucesso',
    readTime: '4 min',
    author: 'Equipe Codelabz',
    image: '/banner-patrono.png',
    content: `
      <p>Uma empresa júnior formada por estudantes de Direito enfrenta um desafio duplo de credibilidade: precisa transmitir a mesma seriedade de um escritório jurídico estabelecido, mas também superar a percepção de que, por ser um projeto acadêmico, teria menos rigor profissional. Foi esse o ponto de partida do site que desenvolvemos para a Patrono Assessoria e Consultoria Júnior, a primeira empresa júnior de Direito da <a href="https://www.uesc.br" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:6px;text-decoration:none;"><img src="/logo-uesc.png" alt="Logo UESC" style="display:inline-block;height:22px;width:auto;vertical-align:middle;margin:0;" />UESC</a> (Universidade Estadual de Santa Cruz).</p>

      <h2>O desafio</h2>
      <p>O site precisava apresentar os serviços jurídicos oferecidos com clareza, sem soar amador, e facilitar o contato com a equipe — tudo isso comunicando, logo no primeiro acesso, o mesmo nível de seriedade esperado de qualquer consultoria jurídica.</p>

      <h2>A solução da Codelabz</h2>
      <p>Desenvolvemos um site institucional com visual sofisticado e estrutura clara, priorizando a apresentação dos serviços jurídicos e um caminho direto até o contato com a equipe. Veja mais sobre como estruturamos esse tipo de projeto nos nossos <a href="/servicos">serviços de criação de sites institucionais</a>.</p>

      <h2>Resultado</h2>
      <p>Na avaliação da própria cliente:</p>

      <blockquote>"Trabalho incrível! Alcançamos a versão final do site em menos de 2 semanas! O Vinicius é super atencioso e dedicado, sempre estava a disposição para tirar qualquer dúvida e realizar qualquer modificação! O site ficou do jeitinho que eu sempre sonhei para a empresa, recomendo muito!" — Maria Eduarda Chagas de Sousa, Patrono Assessoria e Consultoria Júnior</blockquote>

      <p>Confira outros projetos institucionais que já entregamos <a href="/projetos">no nosso portfólio</a>.</p>
    `,
  },
]

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug)
}
