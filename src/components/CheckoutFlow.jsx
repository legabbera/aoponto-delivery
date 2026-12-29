import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  CreditCard,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Store,
  Truck,
} from 'lucide-react';
import { enviarPedidoAoPonto, fmtBRL } from '../data/stores';

export function CheckoutFlow({
  step, // 'pedido' | 'entrega' | 'pagamento' | 'finalizado'
  setStep,
  loja,
  cart,
  user,
  onOpenAuth,
  onOrderComplete,
  onBackToExplore,
}) {
  const [tipoEntrega, setTipoEntrega] = useState('delivery'); // 'delivery' | 'retirada'
  const [rua, setRua] = useState(user?.endereco?.rua || '');
  const [numero, setNumero] = useState(user?.endereco?.numero || '');
  const [bairro, setBairro] = useState(user?.endereco?.bairro || loja?.bairro || '');
  const [referencia, setReferencia] = useState(user?.endereco?.complemento || '');
  const [observacao, setObservacao] = useState('');
  const [metodoPagamento, setMetodoPagamento] = useState(user?.pagamentoPref || 'pix');
  const [trocoPara, setTrocoPara] = useState('');
  const [pixCopiado, setPixCopiado] = useState(false);
  const [pedidoCodigo, setPedidoCodigo] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [syncOnline, setSyncOnline] = useState(false);

  const subtotal = cart.reduce((acc, i) => acc + i.preco * i.qty, 0);
  const taxa = tipoEntrega === 'delivery' ? Number(loja?.taxaEntrega || 0) : 0;
  const total = subtotal + taxa;

  const enderecoFormatado =
    tipoEntrega === 'retirada'
      ? `Retirada no balcão — ${loja.nome}`
      : `${rua || 'Rua não informada'}, ${numero || 's/n'} - ${bairro}${referencia ? ` (${referencia})` : ''}`;

  const finalizarPedido = async () => {
    if (enviando) return;
    setEnviando(true);
    const codigo = `AP-${Math.floor(1000 + Math.random() * 9000)}`;
    const horaAtual = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const resumoItens = cart.map((i) => `${i.qty}x ${i.nome}`).join(', ');

    const resBanco = await enviarPedidoAoPonto(loja, {
      codigo,
      clienteNome: user?.nome || 'Cliente Ao Ponto Delivery',
      clienteCelular: user?.telefone || '',
      hora: horaAtual,
      total,
      tipoEntrega,
      metodoPagamento,
      endereco: enderecoFormatado,
      observacao,
      itens: cart,
    });

    setPedidoCodigo(codigo);
    setSyncOnline(Boolean(resBanco?.ok));
    setEnviando(false);

    onOrderComplete({
      codigo,
      supabaseId: resBanco?.pedidoId || null,
      syncOnline: Boolean(resBanco?.ok),
      lojaNome: loja.nome,
      itensTexto: resumoItens,
      total,
      tipoEntrega,
      endereco: enderecoFormatado,
      metodoPagamento,
      status: 'Recebido pela loja',
      hora: horaAtual,
    });
    setStep('finalizado');
  };

  const abrirComprovanteWhatsApp = () => {
    const resumoItens = cart.map((i) => `• ${i.qty}x ${i.nome} (${fmtBRL(i.preco * i.qty)})`).join('\n');
    const txt =
      `Olá *${loja.nome}*! Fiz um pedido pelo *Ao Ponto Delivery* (#${pedidoCodigo}):\n\n` +
      `${resumoItens}\n\n` +
      `📍 *Entrega:* ${enderecoFormatado}\n` +
      `💳 *Pagamento:* ${metodoPagamento.toUpperCase()}${metodoPagamento === 'dinheiro' && trocoPara ? ` (Troco p/ R$ ${trocoPara})` : ''}\n` +
      `💰 *Total:* ${fmtBRL(total)}` +
      (observacao ? `\n📝 *Obs:* ${observacao}` : '');
    window.open(`https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(txt)}`, '_blank', 'noopener');
  };

  const passos = [
    { id: 'pedido', label: '1. Pedido' },
    { id: 'entrega', label: '2. Entrega' },
    { id: 'pagamento', label: '3. Pagamento' },
    { id: 'finalizado', label: '4. Pronto' },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
      {/* Indicador de Passos */}
      <div className="mb-6 grid grid-cols-4 gap-2">
        {passos.map((p, idx) => {
          const activeIdx = passos.findIndex((x) => x.id === step);
          const done = idx <= activeIdx;
          return (
            <div
              key={p.id}
              className={`rounded-xl px-2 py-2 text-center text-[11px] font-extrabold ${
                done ? 'bg-[#D9481C] text-white' : 'bg-[#EFE7DA] text-[#8C8177]'
              }`}
            >
              {p.label}
            </div>
          );
        })}
      </div>

      {/* ETAPA 1: PÁGINA PEDIDO */}
      {step === 'pedido' && (
        <div className="rounded-3xl border border-[#E8DFD1] bg-[#FFFDF9] p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#EFE7DA] pb-3">
            <h2 className="flex items-center gap-2 text-lg font-black">
              <ShoppingBag className="h-5 w-5 text-[#D9481C]" /> Seu Pedido — {loja.nome}
            </h2>
          </div>

          <div className="mt-4 divide-y divide-[#F1E9DC]">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <span className="font-extrabold text-[#D9481C]">{item.qty}x</span>{' '}
                  <span className="font-bold text-[#1E1B18]">{item.nome}</span>
                </div>
                <span className="font-extrabold">{fmtBRL(item.preco * item.qty)}</span>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <label htmlFor="checkout-observacao" className="mb-1 block text-xs font-bold text-[#6B625A]">
              Observações do pedido (opcional)
            </label>
            <textarea
              id="checkout-observacao"
              name="observacao"
              rows={2}
              value={observacao}
              onChange={(e) => setObservacao(e.target.value)}
              placeholder="Ex: Frango bem dourado, sem farofa, cortar ao meio..."
              className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF6EE] p-3 text-xs font-semibold outline-none focus:border-[#D9481C] focus-visible:ring-2 focus-visible:ring-[#D9481C]"
            />
          </div>

          <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#FAF6EE] p-4">
            <span className="text-sm font-bold text-[#6B625A]">Subtotal dos itens</span>
            <span className="text-lg font-black text-[#1E1B18]">{fmtBRL(subtotal)}</span>
          </div>

          <div className="mt-5 flex justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep('loja')}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E8DFD1] px-4 py-3 text-xs font-bold text-[#6B625A]"
            >
              <ArrowLeft className="h-4 w-4" /> Voltar
            </button>
            <button
              type="button"
              onClick={() => {
                if (!user) return onOpenAuth();
                setStep('entrega');
              }}
              className="flex-1 rounded-xl bg-[#D9481C] py-3 text-xs font-extrabold text-white shadow-md shadow-[#D9481C]/25 hover:bg-[#B43812]"
            >
              {user ? 'Continuar para Entrega ➔' : 'Entrar / Cadastrar para Continuar ➔'}
            </button>
          </div>
        </div>
      )}

      {/* ETAPA 2: PÁGINA ENTREGA / ENDEREÇO */}
      {step === 'entrega' && (
        <div className="rounded-3xl border border-[#E8DFD1] bg-[#FFFDF9] p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-black">
            <MapPin className="h-5 w-5 text-[#D9481C]" /> Entrega ou Retirada
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTipoEntrega('delivery')}
              className={`flex flex-col items-center gap-1.5 rounded-2xl border p-4 text-xs font-extrabold transition ${
                tipoEntrega === 'delivery'
                  ? 'border-[#D9481C] bg-[#FFF5F0] text-[#D9481C]'
                  : 'border-[#E8DFD1] bg-white text-[#6B625A]'
              }`}
            >
              <Truck className="h-5 w-5" />
              Delivery ({fmtBRL(loja.taxaEntrega)})
            </button>
            <button
              type="button"
              onClick={() => setTipoEntrega('retirada')}
              className={`flex flex-col items-center gap-1.5 rounded-2xl border p-4 text-xs font-extrabold transition ${
                tipoEntrega === 'retirada'
                  ? 'border-[#D9481C] bg-[#FFF5F0] text-[#D9481C]'
                  : 'border-[#E8DFD1] bg-white text-[#6B625A]'
              }`}
            >
              <Store className="h-5 w-5" />
              Retirar no Balcão (Grátis)
            </button>
          </div>

          {tipoEntrega === 'delivery' && (
            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-3 gap-2.5">
                <div className="col-span-2">
                  <label htmlFor="checkout-rua" className="sr-only">Rua ou Avenida</label>
                  <input
                    id="checkout-rua"
                    name="street-address"
                    type="text"
                    autoComplete="street-address"
                    placeholder="Rua / Avenida *"
                    value={rua}
                    onChange={(e) => setRua(e.target.value)}
                    className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF6EE] px-3 py-2.5 text-xs font-semibold outline-none focus:border-[#D9481C] focus-visible:ring-2 focus-visible:ring-[#D9481C]"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-numero" className="sr-only">Número</label>
                  <input
                    id="checkout-numero"
                    name="address-number"
                    type="text"
                    placeholder="Nº *"
                    value={numero}
                    onChange={(e) => setNumero(e.target.value)}
                    className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF6EE] px-3 py-2.5 text-xs font-semibold outline-none focus:border-[#D9481C] focus-visible:ring-2 focus-visible:ring-[#D9481C]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="checkout-bairro" className="sr-only">Bairro</label>
                  <input
                    id="checkout-bairro"
                    name="address-level3"
                    type="text"
                    placeholder="Bairro *"
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                    className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF6EE] px-3 py-2.5 text-xs font-semibold outline-none focus:border-[#D9481C] focus-visible:ring-2 focus-visible:ring-[#D9481C]"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-referencia" className="sr-only">Ponto de referência ou Apartamento</label>
                  <input
                    id="checkout-referencia"
                    name="address-line2"
                    type="text"
                    placeholder="Ponto de referência / Apto"
                    value={referencia}
                    onChange={(e) => setReferencia(e.target.value)}
                    className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF6EE] px-3 py-2.5 text-xs font-semibold outline-none focus:border-[#D9481C] focus-visible:ring-2 focus-visible:ring-[#D9481C]"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="mt-5 flex justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep('pedido')}
              className="rounded-xl border border-[#E8DFD1] px-4 py-3 text-xs font-bold text-[#6B625A]"
            >
              Voltar
            </button>
            <button
              type="button"
              onClick={() => setStep('pagamento')}
              className="flex-1 rounded-xl bg-[#D9481C] py-3 text-xs font-extrabold text-white shadow-md shadow-[#D9481C]/25 hover:bg-[#B43812]"
            >
              Ir para Pagamento ({fmtBRL(total)}) ➔
            </button>
          </div>
        </div>
      )}

      {/* ETAPA 3: PAGAMENTO */}
      {step === 'pagamento' && (
        <div className="rounded-3xl border border-[#E8DFD1] bg-[#FFFDF9] p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-black">
            <CreditCard className="h-5 w-5 text-[#D9481C]" /> Pagamento Direto à Loja
          </h2>
          <p className="mt-1 text-xs text-[#6B625A]">
            Sem taxa extra de aplicativo! Escolha como prefere pagar para <strong>{loja.nome}</strong>:
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2.5 text-xs font-extrabold">
            {[
              { id: 'pix', label: '⚡ Pix' },
              { id: 'cartao', label: '💳 Cartão' },
              { id: 'dinheiro', label: '💵 Dinheiro' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMetodoPagamento(m.id)}
                className={`rounded-2xl border py-3 ${
                  metodoPagamento === m.id
                    ? 'border-[#D9481C] bg-[#FFF5F0] text-[#D9481C]'
                    : 'border-[#E8DFD1] bg-white text-[#6B625A]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {metodoPagamento === 'pix' && (
            <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="text-xs font-extrabold text-emerald-800">
                ⚡ Chave Pix da Loja ({loja.nome}):
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#1E1B18]">
                <span className="truncate">{loja.chavePix}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(loja.chavePix);
                    setPixCopiado(true);
                  }}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white"
                >
                  <Copy className="h-3 w-3" /> {pixCopiado ? 'Copiado!' : 'Copiar'}
                </button>
              </div>
            </div>
          )}

          {metodoPagamento === 'cartao' && (
            <div className="mt-4 rounded-2xl bg-[#FAF6EE] p-4 text-xs font-semibold text-[#4A433C]">
              💳 O entregador levará a <strong>maquininha de crédito/débito</strong> no momento da entrega (ou você passa no balcão).
            </div>
          )}

          {metodoPagamento === 'dinheiro' && (
            <div className="mt-4">
              <label htmlFor="checkout-troco" className="mb-1 block text-xs font-bold text-[#6B625A]">
                Precisa de troco para quanto? (Opcional)
              </label>
              <input
                id="checkout-troco"
                name="troco"
                type="text"
                inputMode="decimal"
                placeholder="Ex: 100,00"
                value={trocoPara}
                onChange={(e) => setTrocoPara(e.target.value)}
                className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF6EE] px-3 py-2.5 text-xs font-semibold outline-none focus:border-[#D9481C] focus-visible:ring-2 focus-visible:ring-[#D9481C]"
              />
            </div>
          )}

          <div className="mt-4 space-y-1 rounded-2xl bg-[#FAF6EE] p-4 text-xs">
            <div className="flex justify-between text-[#6B625A]">
              <span>Subtotal</span>
              <span>{fmtBRL(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#6B625A]">
              <span>Taxa de entrega</span>
              <span>{taxa === 0 ? 'Grátis' : fmtBRL(taxa)}</span>
            </div>
            <div className="flex justify-between border-t border-[#E8DFD1] pt-2 text-base font-black text-[#1E1B18]">
              <span>Total</span>
              <span className="text-[#D9481C]">{fmtBRL(total)}</span>
            </div>
          </div>

          <div className="mt-5 flex justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep('entrega')}
              className="rounded-xl border border-[#E8DFD1] px-4 py-3 text-xs font-bold text-[#6B625A]"
            >
              Voltar
            </button>
            <button
              type="button"
              disabled={enviando}
              onClick={finalizarPedido}
              className="flex-1 rounded-xl bg-emerald-600 py-3 text-xs font-extrabold text-white shadow-md hover:bg-emerald-700 disabled:opacity-60"
            >
              {enviando ? '⏳ Enviando para a loja...' : `✅ Confirmar Pedido (${fmtBRL(total)})`}
            </button>
          </div>
        </div>
      )}

      {/* ETAPA 4: FINALIZAÇÃO E AGRADECIMENTO */}
      {step === 'finalizado' && (
        <div className="rounded-3xl border border-emerald-200 bg-[#FFFDF9] p-6 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h2 className="mt-4 text-2xl font-black text-[#1E1B18]">
            Obrigado pelo seu pedido! 🍗🔥
          </h2>
          <p className="mt-2 text-sm text-[#6B625A]">
            Pedido <strong className="text-[#D9481C]">#{pedidoCodigo}</strong> enviado para{' '}
            <strong>{loja.nome}</strong>!
          </p>

          <div className="mt-5 rounded-2xl bg-[#FAF6EE] p-4 text-left text-xs text-[#4A433C]">
            <div><strong>Entrega:</strong> {enderecoFormatado}</div>
            <div className="mt-1"><strong>Pagamento:</strong> {metodoPagamento.toUpperCase()} &bull; <strong>Total:</strong> {fmtBRL(total)}</div>
            <div className="mt-1">
              <strong>Status:</strong>{' '}
              {syncOnline
                ? '🟢 Enviado direto para o painel da loja (acompanhe ao vivo em Meus Pedidos)'
                : '🟢 Registrado! Envie no WhatsApp abaixo para confirmar na loja'}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={abrirComprovanteWhatsApp}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-xs font-extrabold text-white shadow-sm hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" /> Enviar Comprovante no WhatsApp da Loja
            </button>
            <button
              type="button"
              onClick={onBackToExplore}
              className="rounded-xl border border-[#E8DFD1] px-5 py-3 text-xs font-extrabold text-[#1E1B18] hover:border-[#D9481C]"
            >
              Voltar ao Início
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
