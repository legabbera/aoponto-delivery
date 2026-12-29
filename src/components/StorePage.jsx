import { ArrowLeft, Clock, MapPin, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import { fmtBRL } from '../data/stores';

export function StorePage({ loja, cart, onAdd, onRemove, onBack, onGoToOrder }) {
  const totalItens = cart.reduce((acc, i) => acc + i.qty, 0);
  const subtotal = cart.reduce((acc, i) => acc + i.preco * i.qty, 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 pb-28 sm:px-6">
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#6B625A] hover:text-[#D9481C]"
      >
        <ArrowLeft className="h-4 w-4" /> Voltar para pontos do bairro
      </button>

      {/* Cabeçalho da Loja */}
      <div className="rounded-3xl border border-[#E8DFD1] bg-[#FFFDF9] p-5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {loja.logoUrl ? (
              <img
                src={loja.logoUrl}
                alt={loja.nome}
                className="h-16 w-16 rounded-2xl border border-[#E8DFD1] object-cover"
              />
            ) : (
              <div
                className="flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-black text-white shadow-sm"
                style={{ backgroundColor: loja.corLogo || '#D9481C' }}
              >
                {loja.iniciais}
              </div>
            )}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-black text-[#1E1B18]">{loja.nome}</h1>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                    loja.aberto ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {loja.aberto ? '● Aberto agora' : 'Fechado'}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-semibold text-[#6B625A]">
                {loja.categoria} &bull; {loja.bairro}, {loja.cidade}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs font-bold text-[#4A433C]">
                <span className="inline-flex items-center gap-1 text-[#D97706]">
                  <Star className="h-3.5 w-3.5 fill-current" /> {loja.avaliacao}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#D9481C]" /> {loja.tempoEntrega}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#D9481C]" /> Entrega {fmtBRL(loja.taxaEntrega)}
                </span>
              </div>
            </div>
          </div>
          <div className="text-xs font-semibold text-[#6B625A]">{loja.horario}</div>
        </div>
      </div>

      {/* Cardápio — Produtos com Preços */}
      <div className="mt-6 flex items-center justify-between gap-2">
        <h2 className="text-base font-black text-[#1E1B18]">Cardápio da Loja</h2>
        {loja.ehCardapioReal ? (
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700">
            ● Cardápio oficial em tempo real
          </span>
        ) : loja.ehBanco ? (
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-800">
            Catálogo padrão de vitrine
          </span>
        ) : null}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {loja.produtos.map((prod) => {
          const itemCart = cart.find((c) => c.id === prod.id);
          const qty = itemCart?.qty || 0;

          return (
            <div
              key={prod.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FAF6EE] text-2xl">
                  {prod.emoji || '🍗'}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-extrabold text-[#1E1B18]">{prod.nome}</h3>
                    {prod.destaque && (
                      <span className="rounded-md bg-[#D9481C]/10 px-1.5 py-0.5 text-[10px] font-extrabold text-[#D9481C]">
                        Mais pedido
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-[#6B625A]">{prod.desc}</p>
                  <div className="mt-1.5 text-sm font-black text-[#D9481C]">
                    {fmtBRL(prod.preco)}{prod.tipoPreco === 'kg' ? <span className="text-[11px] font-bold text-[#6B625A]"> /kg</span> : ''}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {qty > 0 ? (
                  <div className="flex items-center gap-2 rounded-xl border border-[#D9481C]/30 bg-[#FFF5F0] px-2 py-1">
                    <button
                      type="button"
                      aria-label={`Diminuir quantidade de ${prod.nome}`}
                      onClick={() => onRemove(prod.id)}
                      className="rounded-lg p-1 text-[#D9481C] hover:bg-[#D9481C]/10"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[18px] text-center text-xs font-black text-[#1E1B18]">
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Aumentar quantidade de ${prod.nome}`}
                      onClick={() => onAdd(prod)}
                      className="rounded-lg p-1 text-[#D9481C] hover:bg-[#D9481C]/10"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onAdd(prod)}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#D9481C] px-3 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#B43812]"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Barra Flutuante do Carrinho */}
      {totalItens > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E8DFD1] bg-white/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-2xl backdrop-blur-md">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-[#6B625A]">
                {totalItens} {totalItens === 1 ? 'item' : 'itens'} no pedido
              </div>
              <div className="text-lg font-black text-[#1E1B18]">{fmtBRL(subtotal)}</div>
            </div>
            <button
              type="button"
              onClick={onGoToOrder}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#D9481C] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-[#D9481C]/25 transition hover:bg-[#B43812]"
            >
              <ShoppingBag className="h-4 w-4" /> Ver Pedido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
