import type { BaseDictionary } from "./types";

export const pt: BaseDictionary = {
  meta: {
    title: "{app} – Jogos, histórias e sons para dormir para crianças no iPhone e iPad",
    description:
      "{app} é um app infantil calmo e sem anúncios para crianças de 2 a 10 anos: 14 jogos de raciocínio, 52 histórias lidas em voz alta, histórias para dormir, canções de ninar e sons reais para dormir, um cantinho de perguntas e um criador de histórias com IA. Seis idiomas, um modo infantil bloqueado, e tudo fica no seu aparelho.",
  },
  nav: {
    features: "Recursos",
    games: "Jogos",
    stories: "Histórias",
    sleep: "Sono",
    pro: "Pro",
    privacy: "Segurança",
    faq: "Dúvidas",
    download: "Baixar",
    comingSoon: "Em breve",
    language: "Idioma",
    menu: "Menu",
    skip: "Pular para o conteúdo",
  },
  appStore: { small: "Baixar na", large: "App Store", soonSmall: "Em breve na", soonLarge: "App Store" },
  footer: {
    tagline: "Jogos, histórias e sons para dormir para crianças de 2 a 10 anos, com o Nubbo, o cachorrinho-nuvem. Sem anúncios, sem conta, sem rastreamento.",
    product: "Produto",
    legal: "Informações legais",
    privacy: "Política de Privacidade",
    terms: "Termos de Uso",
    support: "Suporte",
    rights: "Todos os direitos reservados.",
    trademarks: "Apple, iPhone, iPad, Face ID, Apple Intelligence e App Store são marcas comerciais da Apple Inc.",
  },
  legal: {
    updated: "Última atualização: 28 de novembro de 2026",
    back: "Voltar para o início",
    privacyTitle: "Política de Privacidade",
    privacyIntro:
      "Esta política explica como o app {app} para iPhone e iPad (“{app}”, “o app”), desenvolvido por {developer}, trata as informações. O {app} foi feito para crianças de 2 a 10 anos e para os adultos que cuidam delas. Em resumo: tudo o que diz respeito aos seus filhos fica no seu aparelho. O app não tem contas, anúncios, análises de uso nem rastreamento, e o desenvolvedor não mantém nenhum servidor. As informações só saem do aparelho nas compras do {app} Pro e quando um adulto baixa a voz natural opcional.",
    privacySections: [
      {
        title: "1. Dados que coletamos",
        paragraphs: [
          "O desenvolvedor não coleta nem recebe nenhum dado pessoal, seja de crianças ou de adultos. O {app} não tem cadastro, contas de usuário, anúncios, análises de uso nem rastreamento, e não usa o identificador de publicidade.",
          "O que você insere no app fica em um banco de dados no seu aparelho: o primeiro nome ou apelido, a idade e o avatar de cada criança, o que ela jogou, leu e ouviu, as figurinhas, os desenhos, as histórias salvas e as regras que você definiu (limites diários, hora de dormir, quais mundos ficam abertos). O PIN dos pais é armazenado apenas como um hash com salt nas Chaves (Keychain) do aparelho. O Face ID é gerenciado pelo iOS; o {app} nunca tem acesso aos dados do seu rosto.",
        ],
      },
      {
        title: "2. Privacidade das crianças",
        paragraphs: [
          "O {app} está na categoria Infantil da App Store. As crianças não podem comprar nada, abrir links, mudar ajustes nem sair do modo infantil: tudo isso fica na área dos adultos, protegido pelo Face ID ou pelo PIN dos pais. Na parte das crianças não há chats, compartilhamento, recursos sociais nem links para fora do app.",
          "Como não coletamos nenhuma informação pessoal de crianças, não há nada para compartilharmos, vendermos ou apagarmos. Na área dos adultos, um responsável pode remover uma criança e todo o progresso dela a qualquer momento.",
        ],
      },
      {
        title: "3. Apple Intelligence",
        paragraphs: [
          "Em aparelhos com Apple Intelligence, as novas histórias do Criador de Histórias e as respostas do “Por quê, {app}?” podem ser escritas pelo modelo da Apple que funciona no próprio aparelho. As escolhas e as perguntas da criança são processadas no aparelho e não são enviadas ao desenvolvedor nem a mais ninguém. A digitação de perguntas livres fica desativada, a menos que um adulto a ative. Tudo o que o modelo escreve passa por um filtro de segurança infantil no aparelho; nos outros aparelhos, o app usa o seu próprio livro de histórias offline.",
        ],
      },
      {
        title: "4. Voz natural",
        paragraphs: [
          "O {app} pode ler em voz alta com as vozes integradas do iPhone ou com uma voz natural opcional. Se um adulto baixar a voz natural, o app baixa um arquivo público de modelo de voz do GitHub (github.com), onde o projeto k2-fsa/sherpa-onnx o publica. Nenhuma informação sobre você ou seus filhos é enviada com esse pedido; como em qualquer download, o GitHub pode ver o seu endereço IP. A voz é gerada no seu aparelho.",
        ],
      },
      {
        title: "5. Compras e RevenueCat",
        paragraphs: [
          "O {app} Pro é oferecido como compra dentro do app: uma assinatura mensal ou anual com renovação automática, ou uma compra única vitalícia. As compras são processadas pela Apple por meio da sua Conta Apple; o desenvolvedor nunca recebe os seus dados de pagamento.",
          "Para saber se o Pro está ativo, o app usa a RevenueCat, um serviço de compras de terceiros. A RevenueCat recebe informações de compra e de transação e um ID de usuário anônimo do app. Ela não recebe nomes, idades, o que os seus filhos fazem no app nem nada mais que você insira, e não é usada para publicidade nem rastreamento. Política de privacidade da RevenueCat: https://www.revenuecat.com/privacy",
          "As tentativas grátis de cada mundo são contadas no seu aparelho.",
        ],
      },
      {
        title: "6. Backups e exclusão de dados",
        paragraphs: [
          "O {app} não usa sincronização com o iCloud. Como acontece com outros apps, os dados dele podem ser incluídos no backup do iCloud ou do computador do seu próprio aparelho, se você tiver essas opções ativadas; isso é gerenciado pela Apple.",
          "Na área dos adultos, você pode remover uma criança com todo o progresso dela, remover a voz baixada ou apagar todos os dados (todas as crianças, o progresso, as histórias e os desenhos delas, e o PIN). Apagar o app também remove tudo o que ele armazenou no seu aparelho. As assinaturas são gerenciadas e canceladas nos ajustes da sua Conta Apple.",
        ],
      },
      {
        title: "7. Alterações e contato",
        paragraphs: ["Se esta política mudar, atualizaremos esta página e a data acima. Dúvidas? Escreva para {email}."],
      },
    ],
    termsTitle: "Termos de Uso",
    termsIntro:
      "O {app} é licenciado a você nos termos do Contrato de Licença de Usuário Final (EULA) padrão para aplicativos licenciados da Apple, junto com os termos a seguir, incluindo as restrições de uso do modelo de voz natural.",
    termsSections: [
      {
        title: "1. Licença",
        paragraphs: ["O seu uso do {app} é regido pelo EULA padrão da Apple: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"],
      },
      {
        title: "2. {app} Pro, assinaturas e compras",
        paragraphs: [
          "Cada mundo (Jogos, Histórias, Criar, Curiosidade e Sono) pode ser experimentado três vezes de graça em cada aparelho. O {app} Pro desbloqueia tudo: todos os jogos e níveis, a biblioteca completa de histórias, o Criador de Histórias, todos os sons para dormir e todas as canções de ninar.",
          "O Pro está disponível como assinatura mensal ou anual com renovação automática, ou como compra única vitalícia. O plano anual pode começar com uma semana grátis. O preço de cada plano é exibido no app antes da compra, e o pagamento é cobrado na sua Conta Apple quando você confirma. Qualquer parte não utilizada de um teste grátis termina quando você compra uma assinatura.",
          "As assinaturas são renovadas automaticamente ao fim de cada período até que você as cancele. Para não ser cobrado pelo período seguinte, cancele pelo menos 24 horas antes do fim do período atual, nos ajustes da sua Conta Apple. Apagar o app não cancela a assinatura. Os reembolsos são tratados pela Apple. A opção Restaurar compras, na área dos adultos, restaura o Pro em um aparelho conectado à mesma Conta Apple.",
        ],
      },
      {
        title: "3. Para os adultos",
        paragraphs: [
          "O {app} foi pensado para ser usado por crianças com um adulto por perto. Os adultos decidem quais mundos ficam abertos, por quanto tempo e em que horários a criança pode brincar, e se os recursos de IA ficam ativados. As respostas e as histórias são escritas para crianças e simplificadas; não são orientações médicas, de segurança nem educacionais. Histórias e respostas criadas com o Apple Intelligence são geradas e filtradas no aparelho, mas ainda podem conter erros.",
        ],
      },
      {
        title: "4. Voz natural e sua licença",
        paragraphs: [
          "A voz natural opcional é produzida por um modelo de IA, o Supertonic 3 da Supertone Inc., executado no seu aparelho com o sherpa-onnx. A voz é gerada por computador; não é a gravação de uma pessoa. O modelo é licenciado sob a licença BigScience OpenRAIL-M, e o seu uso dele por meio do {app} está sujeito a essa licença, incluindo as restrições de uso. Uma cópia completa da licença está no app, em Adultos › Sobre e privacidade.",
          "De acordo com essas restrições, você não pode usar o modelo nem o que ele produz: de qualquer forma que viole a legislação aplicável; para explorar ou prejudicar menores, ou tentar explorá-los ou prejudicá-los; para gerar ou divulgar informações comprovadamente falsas com o objetivo de prejudicar outras pessoas; para gerar ou divulgar informações pessoais que possam ser usadas para prejudicar alguém; para difamar, depreciar ou assediar outras pessoas; para decisões totalmente automatizadas que afetem negativamente os direitos legais de uma pessoa ou criem obrigações vinculantes; para discriminar ou prejudicar pessoas com base em comportamento social ou características pessoais; para explorar as vulnerabilidades de um grupo específico de pessoas, com base na idade ou em características sociais, físicas ou mentais, de forma que cause danos; para discriminar com base em características protegidas por lei; para dar aconselhamento médico ou interpretar resultados médicos; ou para gerar ou divulgar informações destinadas à administração da justiça, à aplicação da lei ou a processos de imigração ou asilo.",
        ],
      },
      {
        title: "5. Conteúdo e créditos",
        paragraphs: [
          "Os jogos, as histórias do próprio Nubbo e as respostas de Curiosidade foram escritos para o {app}. Os contos clássicos são histórias de domínio público (como as dos irmãos Grimm, de Hans Christian Andersen, de Esopo e contos populares de muitos países) recontadas para crianças pequenas, com novas ilustrações. Os livros ilustrados do mundo todo têm licença aberta CC BY 4.0 e foram adaptados e traduzidos para o {app}; cada livro informa seus autores, ilustradores e fonte. Os documentários da hora da refeição usam fotos de domínio público e com licença aberta, creditadas no app. As canções de ninar e as músicas são melodias tradicionais de domínio público arranjadas para o app e tocadas com instrumentos amostrados de licença livre (GeneralUser GS). Os sons da natureza são gravações publicadas sob a dedicação ao domínio público CC0. Todos os créditos estão no app, em Adultos › Sobre e privacidade › Créditos de histórias, fotos e música.",
        ],
      },
      { title: "6. Contato", paragraphs: ["Dúvidas sobre estes termos: {email}."] },
    ],
  },
  support: {
    title: "Suporte",
    intro: "Algo não está funcionando, ou você tem uma ideia para deixar o {app} ainda melhor para a sua família? Adoraríamos saber.",
    emailLabel: "Envie um e-mail",
    emailHint: "Se for relatar um problema, informe o modelo do aparelho, a versão do iOS e a faixa etária do seu filho.",
    topics: [
      { title: "Sair do modo infantil", text: "Toque no cadeado no alto da tela inicial da criança e use o Face ID ou o seu PIN dos pais. A criança não consegue sair do modo infantil sozinha, nem fechando o app ou reiniciando o aparelho." },
      { title: "Esqueci o PIN dos pais", text: "Depois de várias tentativas erradas, o app espera um pouco antes de permitir a próxima. Se o Face ID estiver configurado, você pode usá-lo e depois definir um novo PIN em Adultos › Segurança." },
      { title: "Manter a criança dentro do app", text: "Os apps não conseguem bloquear sozinhos o gesto de voltar à Tela de Início. Ative o Acesso Guiado em Ajustes › Acessibilidade e, dentro do {app}, clique três vezes no botão lateral. Em Adultos › Segurança você encontra o passo a passo." },
      { title: "Adicionar outra criança", text: "Abra Adultos e adicione uma criança com o nome e a idade dela. O {app} escolhe os jogos, as histórias e a dificuldade de acordo com a idade de cada criança." },
      { title: "Limites de tempo e hora de dormir", text: "Defina um limite diário e uma hora de dormir para cada criança em Adultos › a criança › Regras. Quando o tempo acaba, o Nubbo se despede com carinho e os mundos ficam fechados até o dia seguinte ou até você desbloqueá-los." },
      { title: "A voz natural", text: "Baixe-a uma única vez em Adultos › Ajustes › A voz do Nubbo. Depois disso, ela funciona sem internet. Enquanto ela não for baixada, o {app} lê com a voz do próprio aparelho." },
      { title: "Criador de Histórias sem Apple Intelligence", text: "Em aparelhos sem Apple Intelligence, ou em um idioma que ele ainda não suporta, o Criador de Histórias monta as histórias com o livro de histórias offline do Nubbo, escrito à mão." },
      { title: "Os sons continuam tocando", text: "Os sons para dormir e as canções de ninar continuam tocando com a tela bloqueada. Defina um temporizador de sono no mundo Sono para que eles diminuam e parem sozinhos." },
      { title: "Restaurar compras", text: "Em Adultos › {app} Pro, toque em Restaurar compras com a sessão iniciada na Conta Apple em que você comprou o Pro." },
      { title: "Gerenciar ou cancelar uma assinatura", text: "Abra o app Ajustes › seu nome › Assinaturas. Apagar o app não cancela a assinatura. Para reembolsos, entre em contato com a Apple." },
    ],
  },
};
