import { supabase } from '../lib/supabase';

export const WHATSAPP_SUPORTE = '5521974436415';

export const ESTADOS_CIDADES = {
  RJ: {
    nome: 'Rio de Janeiro',
    cidades: {
      'Rio de Janeiro': ['Tijuca', 'Méier', 'Copacabana', 'Barra da Tijuca', 'Campo Grande', 'Jacarepaguá', 'Botafogo', 'Bangu'],
      'Niterói': ['Icaraí', 'Centro', 'Fonseca', 'Itaipu'],
      'Duque de Caxias': ['Centro', 'Jardim 25 de Agosto', 'Vila São Luís'],
      'Nova Iguaçu': ['Centro', 'Comendador Soares', 'Austin'],
    },
  },
  SP: {
    nome: 'São Paulo',
    cidades: {
      'São Paulo': ['Mooca', 'Tatuapé', 'Santana', 'Pinheiros', 'Ipiranga', 'Vila Mariana'],
      'Campinas': ['Cambuí', 'Centro', 'Taquaral'],
      'Guarulhos': ['Centro', 'Maia', 'Vila Galvão'],
    },
  },
  MG: {
    nome: 'Minas Gerais',
    cidades: {
      'Belo Horizonte': ['Savassi', 'Pampulha', 'Barreiro', 'Centro', 'Castelo'],
      'Contagem': ['Eldorado', 'Industrial'],
    },
  },
  PR: {
    nome: 'Paraná',
    cidades: {
      'Curitiba': ['Água Verde', 'Batel', 'Portão', 'Centro'],
    },
  },
  BA: {
    nome: 'Bahia',
    cidades: {
      'Salvador': ['Pituba', 'Barra', 'Brotas', 'Itapuã'],
    },
  },
};

export const LOJAS_DEMO = [
  {
    id: 'loja-brasa-ouro',
    slug: 'assadeira-brasa-de-ouro',
    nome: 'Assadeira Brasa de Ouro',
    categoria: 'Frango Assado & Costela',
    estado: 'RJ',
    cidade: 'Rio de Janeiro',
    bairro: 'Tijuca',
    aberto: true,
    horario: 'Sex a Dom • 08h às 15h',
    tempoEntrega: '25–35 min',
    taxaEntrega: 6.0,
    avaliacao: 4.9,
    chavePix: 'brasadeouro@pix.com.br',
    whatsapp: '5521974436415',
    corLogo: '#D9481C',
    iniciais: 'BO',
    destaque: 'Frango na brasa com farofa crocante',
    produtos: [
      { id: 'p1', nome: 'Frango Inteiro Assado na Brasa', desc: 'Acompanha farofa crocante e molho da casa', preco: 48.0, emoji: '🍗', destaque: true },
      { id: 'p2', nome: 'Meio Frango Assado', desc: 'Porção ideal para 2 pessoas', preco: 26.0, emoji: '🍗' },
      { id: 'p3', nome: 'Costela Bovina Bafo (500g)', desc: 'Desmanchando, assada lentamente por 6h', preco: 42.0, emoji: '🥩', destaque: true },
      { id: 'p4', nome: 'Maionese Caseira de Batata (500g)', desc: 'Receita tradicional de domingo', preco: 16.0, emoji: '🥗' },
      { id: 'p5', nome: 'Farofa Especial com Bacon (300g)', desc: 'Crocante e bem temperada', preco: 12.0, emoji: '🥣' },
      { id: 'p6', nome: 'Refrigerante 2L Gelado', desc: 'Coca-Cola ou Guaraná Antarctica', preco: 14.0, emoji: '🥤' },
    ],
  },
  {
    id: 'loja-espeto-do-ze',
    slug: 'churrasquinho-do-ze',
    nome: 'Churrasquinho do Zé',
    categoria: 'Churrasquinho & Espetos',
    estado: 'RJ',
    cidade: 'Rio de Janeiro',
    bairro: 'Méier',
    aberto: true,
    horario: 'Ter a Dom • 17h às 23h',
    tempoEntrega: '20–30 min',
    taxaEntrega: 5.0,
    avaliacao: 4.8,
    chavePix: 'churrasquinhodoze@pix.com.br',
    whatsapp: '5521974436415',
    corLogo: '#B43812',
    iniciais: 'CZ',
    destaque: 'Espetinhos artesanais na brasa viva',
    produtos: [
      { id: 'z1', nome: 'Combo 5 Espetos Mistos', desc: 'Carne, frango, linguiça, coração e queijo coalho', preco: 45.0, emoji: '🍢', destaque: true },
      { id: 'z2', nome: 'Espeto de Picanha Especial', desc: 'Com farofa e vinagrete', preco: 15.0, emoji: '🥩' },
      { id: 'z3', nome: 'Espeto de Frango c/ Bacon', desc: 'Suculento no carvão', preco: 11.0, emoji: '🍗' },
      { id: 'z4', nome: 'Pão de Alho na Brasa', desc: 'Recheio cremoso artesanal', preco: 9.0, emoji: '🥖' },
      { id: 'z5', nome: 'Aipim Frito Crocante (400g)', desc: 'Sequinhos por fora, macios por dentro', preco: 18.0, emoji: '🍟' },
    ],
  },
  {
    id: 'loja-rainha-assados',
    slug: 'rainha-dos-assados',
    nome: 'Rainha dos Assados',
    categoria: 'Frango Assado & Guarnições',
    estado: 'RJ',
    cidade: 'Rio de Janeiro',
    bairro: 'Tijuca',
    aberto: true,
    horario: 'Sáb e Dom • 07h30 às 15h',
    tempoEntrega: '30–40 min',
    taxaEntrega: 7.0,
    avaliacao: 4.9,
    chavePix: 'rainhaassados@pix.com.br',
    whatsapp: '5521974436415',
    corLogo: '#E06D1B',
    iniciais: 'RA',
    destaque: 'Combo Família de Domingo',
    produtos: [
      { id: 'r1', nome: 'Combo Domingo Família', desc: '1 Frango Inteiro + Maionese + Farofa + Refri 2L', preco: 79.9, emoji: '🔥', destaque: true },
      { id: 'r2', nome: 'Frango Recheado com Farofa', desc: 'Dourado no ponto certo', preco: 52.0, emoji: '🍗' },
      { id: 'r3', nome: 'Linguiça Toscana na Brasa (500g)', desc: 'Bem assadinha com limão', preco: 24.0, emoji: '🌭' },
      { id: 'r4', nome: 'Salpicão de Frango (500g)', desc: 'Com batata palha extra', preco: 22.0, emoji: '🥗' },
    ],
  },
  {
    id: 'loja-ponto-carvao',
    slug: 'ponto-do-carvao-churrasco',
    nome: 'Ponto do Carvão',
    categoria: 'Churrasco & Frango',
    estado: 'RJ',
    cidade: 'Rio de Janeiro',
    bairro: 'Copacabana',
    aberto: true,
    horario: 'Qua a Dom • 11h às 22h',
    tempoEntrega: '25–40 min',
    taxaEntrega: 6.5,
    avaliacao: 4.7,
    chavePix: 'pontodocarvao@pix.com.br',
    whatsapp: '5521974436415',
    corLogo: '#9A3412',
    iniciais: 'PC',
    destaque: 'Marmita de churrasco e frango assado',
    produtos: [
      { id: 'c1', nome: 'Marmita Churrasco Completo', desc: 'Arroz, feijão tropeiro, farofa, vinagrete e 3 carnes', preco: 32.0, emoji: '🍱', destaque: true },
      { id: 'c2', nome: 'Frango Assado Inteiro', desc: 'Temperado 24h na cerveja e ervas', preco: 46.0, emoji: '🍗' },
      { id: 'c3', nome: 'Batata Dourada Assada (400g)', desc: 'Assada na gordura do frango', preco: 14.0, emoji: '🥔' },
    ],
  },
  {
    id: 'loja-sabor-domingo',
    slug: 'sabor-de-domingo-assados',
    nome: 'Sabor de Domingo Assados',
    categoria: 'Frango Assado',
    estado: 'RJ',
    cidade: 'Rio de Janeiro',
    bairro: 'Barra da Tijuca',
    aberto: false,
    horario: 'Abre Sáb às 08h',
    tempoEntrega: '35–45 min',
    taxaEntrega: 8.0,
    avaliacao: 4.8,
    chavePix: 'sabordedomingo@pix.com.br',
    whatsapp: '5521974436415',
    corLogo: '#78716C',
    iniciais: 'SD',
    destaque: 'Frango caipira e costelinha barbecue',
    produtos: [
      { id: 's1', nome: 'Frango Assado Tradicional', desc: 'Bem dourado com farofa', preco: 49.0, emoji: '🍗' },
      { id: 's2', nome: 'Costelinha Suína Barbecue (500g)', desc: 'Molho artesanal da casa', preco: 44.0, emoji: '🍖' },
    ],
  },
];

/** Embaralhamento Fisher-Yates para garantir que a lista nunca apareça na mesma ordem */
export function embaralharLojas(lista) {
  const abertas = lista.filter((l) => l.aberto);
  const fechadas = lista.filter((l) => !l.aberto);

  const shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // Lojas abertas sempre primeiro (em ordem randômica), fechadas por último
  return [...shuffle(abertas), ...shuffle(fechadas)];
}

/** Busca lojas reais no Supabase do Ao Ponto e mescla com vitrine demo */
export function normalizarSlug(valor) {
  return String(valor || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function carregarLojasConectadas() {
  try {
    const { data: tenants } = await supabase
      .from('tenants')
      .select('id, nome, slug, cidade, bairro, telefone, logo_url, ativo')
      .eq('ativo', true)
      .limit(20);

    if (Array.isArray(tenants) && tenants.length > 0) {
      const reais = tenants.map((t, idx) => ({
        id: t.id,
        slug: normalizarSlug(t.slug || t.nome || `loja-${idx}`),
        nome: t.nome || 'Ponto Parceiro Ao Ponto',
        categoria: 'Frango Assado & Churrasquinho',
        estado: 'RJ',
        cidade: t.cidade || 'Rio de Janeiro',
        bairro: t.bairro || 'Tijuca',
        aberto: true,
        horario: 'Aberto hoje • Ao Ponto Lojas',
        tempoEntrega: '25–40 min',
        taxaEntrega: 6.0,
        avaliacao: 4.9,
        chavePix: t.telefone || 'pix@aoponto.app.br',
        whatsapp: (t.telefone || WHATSAPP_SUPORTE).replace(/\D/g, ''),
        logoUrl: t.logo_url || '',
        corLogo: '#D9481C',
        iniciais: (t.nome || 'AP').slice(0, 2).toUpperCase(),
        destaque: 'Loja oficial conectada ao Ao Ponto',
        produtos: LOJAS_DEMO[0].produtos,
      }));
      return embaralharLojas([...reais, ...LOJAS_DEMO]);
    }
  } catch (_) {}

  return embaralharLojas(LOJAS_DEMO);
}

export function fmtBRL(v) {
  return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
