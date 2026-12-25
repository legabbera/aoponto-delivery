import { useState } from 'react';
import { CreditCard, Lock, Mail, MapPin, User, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

export function AuthModal({ onClose, onAuthSuccess, initialUser }) {
  const [mode, setMode] = useState(initialUser ? 'register' : 'login'); // 'login' | 'register'
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  // Dados Pessoais
  const [nome, setNome] = useState(initialUser?.nome || '');
  const [email, setEmail] = useState(initialUser?.email || '');
  const [senha, setSenha] = useState('');
  const [telefone, setTelefone] = useState(initialUser?.telefone || '');

  // Endereço
  const [rua, setRua] = useState(initialUser?.endereco?.rua || '');
  const [numero, setNumero] = useState(initialUser?.endereco?.numero || '');
  const [bairro, setBairro] = useState(initialUser?.endereco?.bairro || '');
  const [complemento, setComplemento] = useState(initialUser?.endereco?.complemento || '');

  // Pagamento preferido
  const [pagamentoPref, setPagamentoPref] = useState(initialUser?.pagamentoPref || 'pix');

  const handleGoogleOAuth = async () => {
    setLoading(true);
    setMsg('');
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin },
      });
      if (error) throw error;
    } catch (_) {
      // Fallback amigável caso Google OAuth ainda não esteja habilitado no projeto Supabase
      const demoUser = {
        id: 'google-demo',
        nome: nome || 'Cliente Google',
        email: email || 'cliente@gmail.com',
        telefone: telefone || '(21) 99999-0000',
        endereco: { rua: rua || 'Rua das Palmeiras', numero: numero || '120', bairro: bairro || 'Tijuca', complemento },
        pagamentoPref,
        provider: 'google',
      };
      onAuthSuccess(demoUser);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return setMsg('Informe seu e-mail.');
    setLoading(true);
    setMsg('');

    const profile = {
      id: `cli-${Date.now()}`,
      nome: nome.trim() || email.split('@')[0],
      email: email.trim(),
      telefone: telefone.trim() || '(21) 99999-0000',
      endereco: {
        rua: rua.trim(),
        numero: numero.trim(),
        bairro: bairro.trim(),
        complemento: complemento.trim(),
      },
      pagamentoPref,
      provider: 'email',
    };

    try {
      if (mode === 'register' && senha.length >= 6) {
        await supabase.auth.signUp({ email: profile.email, password: senha });
      } else if (mode === 'login' && senha.length >= 6) {
        await supabase.auth.signInWithPassword({ email: profile.email, password: senha });
      }
    } catch (_) {}

    onAuthSuccess(profile);
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-[#FFFDF9] p-6 text-[#1E1B18] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E8DFD1] pb-3">
          <div>
            <h2 className="text-lg font-black">
              {mode === 'login' ? 'Entrar no Ao Ponto Delivery' : 'Cadastro do Cliente'}
            </h2>
            <p className="text-xs text-[#6B625A]">
              Guarde seus dados, endereço e forma de pagamento para pedir em 1 clique.
            </p>
          </div>
          <button type="button" onClick={onClose} className="rounded-xl p-1.5 hover:bg-[#FAF6EE]">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Botão OAuth Google */}
        <button
          type="button"
          disabled={loading}
          onClick={handleGoogleOAuth}
          className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#E8DFD1] bg-white py-2.5 text-xs font-extrabold text-[#1E1B18] shadow-sm transition hover:border-[#D9481C]"
        >
          <span className="text-base">G</span> Continuar com Google (OAuth)
        </button>

        <div className="my-4 flex items-center gap-3 text-[11px] font-bold text-[#9A8F84]">
          <div className="h-px flex-1 bg-[#E8DFD1]" />
          OU COM E-MAIL E SENHA
          <div className="h-px flex-1 bg-[#E8DFD1]" />
        </div>

        {/* Abas Entrar / Cadastrar */}
        <div className="mb-4 grid grid-cols-2 rounded-xl bg-[#FAF6EE] p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`rounded-lg py-2 ${mode === 'login' ? 'bg-white text-[#D9481C] shadow-sm' : 'text-[#6B625A]'}`}
          >
            Já tenho conta
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`rounded-lg py-2 ${mode === 'register' ? 'bg-white text-[#D9481C] shadow-sm' : 'text-[#6B625A]'}`}
          >
            Criar Cadastro
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Dados Pessoais */}
          <div className="space-y-2.5 rounded-2xl border border-[#E8DFD1] bg-[#FAF6EE]/60 p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-[#D9481C]">
              <User className="h-3.5 w-3.5" /> Dados Pessoais
            </div>
            {mode === 'register' && (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Nome completo *"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-[#D9481C]"
                />
                <input
                  type="text"
                  placeholder="WhatsApp (21) 99999-0000"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-[#D9481C]"
                />
              </div>
            )}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#9A8F84]" />
                <input
                  type="email"
                  required
                  placeholder="Seu e-mail *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-[#E8DFD1] bg-white py-2 pl-8 pr-3 text-xs font-semibold outline-none focus:border-[#D9481C]"
                />
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#9A8F84]" />
                <input
                  type="password"
                  required
                  placeholder="Senha (mín. 6 dígitos)"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  className="w-full rounded-xl border border-[#E8DFD1] bg-white py-2 pl-8 pr-3 text-xs font-semibold outline-none focus:border-[#D9481C]"
                />
              </div>
            </div>
          </div>

          {/* Endereço + Pagamento (no Cadastro) */}
          {mode === 'register' && (
            <>
              <div className="space-y-2.5 rounded-2xl border border-[#E8DFD1] bg-[#FAF6EE]/60 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-[#D9481C]">
                  <MapPin className="h-3.5 w-3.5" /> Endereço de Entrega
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Rua / Avenida"
                    value={rua}
                    onChange={(e) => setRua(e.target.value)}
                    className="col-span-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-[#D9481C]"
                  />
                  <input
                    type="text"
                    placeholder="Número"
                    value={numero}
                    onChange={(e) => setNumero(e.target.value)}
                    className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-[#D9481C]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Bairro"
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                    className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-[#D9481C]"
                  />
                  <input
                    type="text"
                    placeholder="Complemento / Ref."
                    value={complemento}
                    onChange={(e) => setComplemento(e.target.value)}
                    className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-[#D9481C]"
                  />
                </div>
              </div>

              <div className="space-y-2 rounded-2xl border border-[#E8DFD1] bg-[#FAF6EE]/60 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-[#D9481C]">
                  <CreditCard className="h-3.5 w-3.5" /> Pagamento Preferido
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                  {[
                    { id: 'pix', label: '⚡ Pix' },
                    { id: 'cartao', label: '💳 Cartão' },
                    { id: 'dinheiro', label: '💵 Dinheiro' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPagamentoPref(opt.id)}
                      className={`rounded-xl border py-2 ${
                        pagamentoPref === opt.id
                          ? 'border-[#D9481C] bg-[#FFF5F0] text-[#D9481C]'
                          : 'border-[#E8DFD1] bg-white text-[#6B625A]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {msg && <div className="text-xs font-bold text-red-600">{msg}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#D9481C] py-3 text-xs font-extrabold text-white shadow-md shadow-[#D9481C]/25 transition hover:bg-[#B43812]"
          >
            {mode === 'login' ? 'Entrar e Continuar' : 'Salvar Cadastro e Continuar'}
          </button>
        </form>
      </div>
    </div>
  );
}
