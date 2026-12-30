/* ============================================================
   SERVIÇOS DO STUDIO CINTIA BRUM: edite só este arquivo.
   - Mudar preço ou duração: troque o texto entre aspas.
   - Tirar um serviço: apague a linha dele.
   - Incluir um serviço: copie uma linha e troque os dados.
   - Trocar foto: coloque a nova na pasta img e mude o nome aqui.
   ============================================================ */
const SERVICOS = [
  {
    categoria: "Sobrancelhas e cílios",
    texto: "Desenho, cor e alinhamento dos fios, do design simples ao lash lifting.",
    fotos: [
      ["img/brow.jpg", "Olho e sobrancelha com fios penteados para cima"],
      ["img/design.jpg", "Design de sobrancelha feito no estúdio"],
      ["img/henna.jpg", "Sobrancelha desenhada, vista de perto"],
      ["img/lash.jpg", "Cílios curvados, vistos de perto"]
    ],
    itens: [
      { nome: "Design de sobrancelhas", duracao: "25 min", preco: "R$ 38" },
      { nome: "Design de sobrancelhas com henna", duracao: "45 min", preco: "R$ 50" },
      { nome: "Brow lamination", duracao: "1 h", preco: "R$ 110" },
      { nome: "Coloração de sobrancelhas", duracao: "40 min", preco: "R$ 45" },
      { nome: "Lash lifting", duracao: "1 h", preco: "R$ 120" }
    ]
  },
  {
    categoria: "Micropigmentação e lábios",
    texto: "Micropigmentação de sobrancelhas e cor suave para os lábios.",
    fotos: [
      ["img/micro.jpg", "Micropigmentação de sobrancelhas feita no estúdio, vista de perto"],
      ["img/lips.jpg", "Lábios vistos de perto"]
    ],
    itens: [
      { nome: "Micropigmentação", duracao: "3 h", preco: "R$ 400" },
      { nome: "Bio lips", duracao: "2 h", preco: "R$ 295" },
      { nome: "Retoques de micropigmentação", duracao: "Duração e valor a confirmar com o estúdio", preco: "Consultar", whatsapp: true }
    ]
  },
  {
    categoria: "Cuidados faciais",
    texto: "Limpeza, esfoliação e peelings para a rotina de cuidado com o rosto.",
    fotos: [
      ["img/limpeza.jpg", "Cliente com máscara facial durante o atendimento"],
      ["img/peeling.jpg", "Aplicação de produto no rosto durante um peeling"]
    ],
    itens: [
      { nome: "Limpeza de pele", duracao: "2 h", preco: "R$ 150" },
      { nome: "Dermaplaning", duracao: "1 h", preco: "R$ 120" },
      { nome: "Peeling químico", duracao: "1 h", preco: "R$ 150" },
      { nome: "Peeling Rose de Mer", duracao: "1 h", preco: "R$ 350" },
      { nome: "Jato de plasma (eletrocautério)", duracao: "45 min", preco: "R$ 110" }
    ]
  },
  {
    categoria: "Depilação e cuidados corporais",
    texto: "Cera, linha egípcia, banho de lua e cone hindu.",
    fotos: [
      ["img/rosas.jpg", "Bancada do estúdio com rosas, linha e espelho de mão"]
    ],
    itens: [
      { nome: "Banho de lua", duracao: "2 h", preco: "R$ 120" },
      { nome: "Depilação de buço com cera", duracao: "20 min", preco: "R$ 20" },
      { nome: "Depilação de bumbum", duracao: "30 min", preco: "R$ 35" },
      { nome: "Depilação de meia perna", duracao: "30 min", preco: "R$ 35" },
      { nome: "Depilação de axila", duracao: "30 min", preco: "R$ 38" },
      { nome: "Depilação de perna completa", duracao: "30 min", preco: "R$ 55" },
      { nome: "Depilação de virilha completa", duracao: "30 min", preco: "R$ 80" },
      { nome: "Epilação egípcia de buço", duracao: "10 min", preco: "R$ 15" },
      { nome: "Epilação facial egípcia", duracao: "30 min", preco: "R$ 40" },
      { nome: "Cone hindu", duracao: "40 min", preco: "R$ 50" }
    ]
  }
];
