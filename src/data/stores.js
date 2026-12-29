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

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function ehUuidValido(v) {
  return Boolean(v && UUID_REGEX.test(String(v)));
}

export const STATUS_LABEL_APD = {
  aguardando: 'Recebido pela loja',
  confirmado: 'Confirmado pela loja',
  preparo: 'Na brasa / Em preparo',
  pronto: 'Pronto para entrega/retirada',
  entregue: 'Entregue / Finalizado',
  cancelado: 'Cancelado',
};

/** Busca lojas reais e seus respectivos produtos no Supabase do Ao Ponto */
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
    const [{ data: tenants }, { data: produtos }, { data: owners }] = await Promise.all([
      supabase
        .from('tenants')
        .select('id, nome, slug, plano, created_at')
        .neq('plano', 'bloqueado')
        .neq('slug', 'master')
        .order('created_at', { ascending: false })
        .limit(30),
      supabase
        .from('produtos')
        .select('id, tenant_id, nome, descricao, preco, tipo_preco, emoji, ativo')
        .eq('ativo', true),
      supabase
        .from('profiles')
        .select('tenant_id, celular, role')
        .eq('role', 'owner'),
    ]);

    const produtosPorTenant = new Map();
    (produtos || []).forEach((p) => {
      if (!p?.tenant_id) return;
      if (!produtosPorTenant.has(p.tenant_id)) produtosPorTenant.set(p.tenant_id, []);
      produtosPorTenant.get(p.tenant_id).push({
        id: p.id,
        nome: p.nome,
        desc: p.descricao || 'Assado na brasa ao ponto',
        preco: Number(p.preco) || 0,
        tipoPreco: p.tipo_preco || 'unidade',
        emoji: p.emoji || '🍗',
        ehBanco: true,
      });
    });

    const zapPorTenant = new Map();
    (owners || []).forEach((o) => {
      if (!o?.tenant_id || !o?.celular) return;
      const dig = String(o.celular).replace(/\D/g, '');
      if (dig) zapPorTenant.set(o.tenant_id, dig.length <= 11 ? `55${dig}` : dig);
    });

    if (Array.isArray(tenants) && tenants.length > 0) {
      const reais = tenants.map((t, idx) => {
        const prods = produtosPorTenant.get(t.id) || [];
        const temProdsReais = prods.length > 0;
        const zap = zapPorTenant.get(t.id) || WHATSAPP_SUPORTE;
        return {
          id: t.id,
          slug: normalizarSlug(t.slug || t.nome || `loja-${idx}`),
          nome: t.nome || 'Ponto Parceiro Ao Ponto',
          categoria: 'Frango Assado & Churrasquinho',
          estado: 'RJ',
          cidade: 'Rio de Janeiro',
          bairro: 'Centro',
          aberto: true,
          horario: 'Aberto hoje • Ao Ponto Lojas',
          tempoEntrega: '25–40 min',
          taxaEntrega: 6.0,
          avaliacao: 4.9,
          chavePix: zapPorTenant.get(t.id)?.replace(/^55/, '') || 'Consultar WhatsApp da loja',
          whatsapp: zap,
          logoUrl: '',
          corLogo: '#D9481C',
          iniciais: (t.nome || 'AP').slice(0, 2).toUpperCase(),
          destaque: temProdsReais ? 'Cardápio oficial em tempo real' : 'Loja oficial conectada ao Ao Ponto',
          ehCardapioReal: temProdsReais,
          ehBanco: true,
          produtos: temProdsReais ? prods : LOJAS_DEMO[0].produtos,
        };
      });
      return embaralharLojas([...reais, ...LOJAS_DEMO]);
    }
  } catch (err) {
    console.warn('[APD] Erro ao carregar lojas/produtos do Supabase:', err);
  }

  return embaralharLojas(LOJAS_DEMO);
}

/** Grava o pedido finalizado no Supabase (public.pedidos + public.itens_pedido) */
export async function enviarPedidoAoPonto(loja, dados) {
  if (!loja?.id || !ehUuidValido(loja.id)) {
    return { ok: false, motivo: 'loja_demo' };
  }

  try {
    const hojeIso = new Date().toISOString().slice(0, 10);
    const metaTag = `[APD|${dados.codigo}|${dados.tipoEntrega}|${dados.metodoPagamento}|${dados.endereco}|${dados.observacao || ''}]`;

    const { data: pedido, error: pErr } = await supabase
      .from('pedidos')
      .insert({
        tenant_id: loja.id,
        cliente_nome: dados.clienteNome || 'Cliente Ao Ponto Delivery',
        cliente_celular: String(dados.clienteCelular || '').replace(/\D/g, ''),
        data_retirada: hojeIso,
        horario_retirada: dados.hora || new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        status: 'aguardando',
        total: Number(dados.total) || 0,
        observacoes: metaTag,
      })
      .select()
      .single();

    if (pErr || !pedido) {
      return { ok: false, motivo: pErr?.message || 'erro_insert' };
    }

    if (Array.isArray(dados.itens) && dados.itens.length > 0) {
      const itensPayload = dados.itens.map((it) => ({
        pedido_id: pedido.id,
        produto_id: ehUuidValido(it.id) ? it.id : null,
        produto_nome: it.nome,
        quantidade: Number(it.qty) || 1,
        preco_unitario: Number(it.preco) || 0,
        observacao: dados.tipoEntrega === 'delivery' ? 'Ao Ponto Delivery' : 'Retirada Balcão (APD)',
      }));
      await supabase.from('itens_pedido').insert(itensPayload);
    }

    return { ok: true, pedidoId: pedido.id };
  } catch (err) {
    console.warn('[APD] Falha ao enviar pedido ao Supabase:', err);
    return { ok: false, motivo: err?.message || 'erro_rede' };
  }
}

/** Busca status atualizados no Supabase para os pedidos do cliente em Meus Pedidos */
export async function buscarStatusPedidosCliente(myOrders = []) {
  const ids = myOrders.map((o) => o?.supabaseId).filter((id) => ehUuidValido(id));
  if (ids.length === 0) return {};

  try {
    const { data, error } = await supabase
      .from('pedidos')
      .select('id, status')
      .in('id', ids);

    if (error || !Array.isArray(data)) return {};
    const mapa = {};
    data.forEach((row) => {
      mapa[row.id] = {
        statusCodigo: row.status,
        statusRotulo: STATUS_LABEL_APD[row.status] || row.status,
      };
    });
    return mapa;
  } catch (_) {
    return {};
  }
}

export function fmtBRL(v) {
  return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
