import { useEffect, useRef, useState } from 'react';
import {
  Download,
  Flame,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { WHATSAPP_SUPORTE } from '../data/stores';

export function LandingPage({ onEnterApp, canInstallPwa, onInstallPwa }) {
  const [legalModal, setLegalModal] = useState(null); // 'lgpd' | 'termos' | null
  const heroVideoRef = useRef(null);
  const [videoVisible, setVideoVisible] = useState(false);

  useEffect(() => {
    const v = heroVideoRef.current;
    if (!v) return;
    v.playbackRate = 0.72; // Câmera lenta suave destacando a suculência dos pratos

    const onPlay = () => {
      v.playbackRate = 0.72;
      setVideoVisible(true);
    };
    const onTimeUpdate = () => {
      if (!v.duration || Number.isNaN(v.duration)) return;
      const restante = v.duration - v.currentTime;
      // Fade-out suave nos últimos 1.2s e fade-in suave na entrada
      if (restante <= 1.2) {
        setVideoVisible(false);
      } else if (v.currentTime >= 0.15) {
        setVideoVisible(true);
      }
    };

    v.addEventListener('playing', onPlay);
    v.addEventListener('timeupdate', onTimeUpdate);
    return () => {
      v.removeEventListener('playing', onPlay);
      v.removeEventListener('timeupdate', onTimeUpdate);
    };
  }, []);

  useEffect(() => {
    if (!legalModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalModal]);

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP_SUPORTE}?text=${encodeURIComponent(
        'Olá! Quero saber mais sobre o Ao Ponto Delivery!'
      )}`,
      '_blank',
      'noopener'
    );
  };

  return (
    <div id="home" className="min-h-screen bg-[#FAF6EE] text-[#1E1B18]">
      {/* CABEÇALHO */}
      <header className="sticky top-0 z-40 border-b border-[#E8DFD1] bg-[#FAF6EE]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#home" aria-label="Ao Ponto Delivery - Início" className="flex items-center py-2">
            <img src="/logo-cor.png" alt="Ao Ponto Delivery" style={{ width: '140px', height: 'auto' }} className="object-contain" />
          </a>

          <nav className="hidden items-center gap-6 text-sm font-bold text-[#4A433C] md:flex">
            <a href="#home" className="transition hover:text-[#D9481C]">Home</a>
            <a href="#objetivo" className="transition hover:text-[#D9481C]">Objetivo</a>
            <button
              type="button"
              onClick={onInstallPwa}
              className="inline-flex items-center gap-1.5 transition hover:text-[#D9481C]"
            >
              <Download className="h-4 w-4" /> Download PWA
            </button>
            <button
              type="button"
              onClick={openWhatsApp}
              className="inline-flex items-center gap-1.5 text-[#15803D] transition hover:opacity-80"
            >
              <MessageCircle className="h-4 w-4" /> Contato (WhatsApp)
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onEnterApp}
              className="rounded-xl bg-[#D9481C] px-4 py-2 text-xs font-extrabold text-white shadow-md shadow-[#D9481C]/25 transition hover:bg-[#B43812] sm:text-sm"
            >
              Pedir Agora
            </button>
          </div>
        </div>

        {/* Menu rápido mobile */}
        <div className="flex items-center justify-around border-t border-[#EFE7DA] px-2 py-2 text-[11px] font-bold text-[#4A433C] md:hidden">
          <a href="#home">Home</a>
          <a href="#objetivo">Objetivo</a>
          <button type="button" onClick={onInstallPwa} className="text-[#D9481C]">
            Baixar PWA
          </button>
          <button type="button" onClick={openWhatsApp} className="text-[#15803D]">
            WhatsApp
          </button>
        </div>
      </header>

      <main id="main-content">
      {/* 1ª SEÇÃO — HERO COM VÍDEO DE FUNDO EM CÂMERA LENTA + FADE-IN / FADE-OUT */}
      <section className="relative overflow-hidden bg-[#1E1B18] px-4 py-16 text-white sm:py-24">
        <video
          ref={heroVideoRef}
          src="/hero-brasa.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full scale-[1.03] object-cover transition-opacity duration-1000 ease-in-out ${
            videoVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {/* Overlay cinematográfico quente destacando a suculência sem perder leitura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1E1B18]/80 via-[#2B1F1A]/62 to-[#7C240B]/70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1B18]/85 via-transparent to-[#1E1B18]/45"
        />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-[#FDBA74] backdrop-blur-sm">
              <Flame className="h-4 w-4 text-[#F97316]" />
              Frango Assado &amp; Churrasquinho do seu Bairro
            </div>

            <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              O cheirinho de brasa do seu bairro,{' '}
              <span className="text-[#FB923C]">na palma da sua mão.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Encontre as melhores assadeiras de frango e churrasquinhos perto de você,
              peça sem taxas abusivas e receba quentinho em casa — ou retire sem fila no balcão!
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onEnterApp}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#D9481C] px-6 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-[#D9481C]/35 transition hover:bg-[#EA580C] sm:text-base"
              >
                <MapPin className="h-5 w-5" /> Encontrar Pontos no Meu Bairro
              </button>

              <button
                type="button"
                onClick={onInstallPwa}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Smartphone className="h-5 w-5" />
                {canInstallPwa ? 'Instalar App (PWA)' : 'Baixar no Celular (PWA)'}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-white/75">
              <span>✅ 100% Gratuito para o cliente</span>
              <span>✅ Direto com o ponto do seu bairro</span>
              <span>✅ Pix, Cartão ou Dinheiro</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <img src="/logo-branca.png" alt="Ao Ponto Delivery" className="h-9 w-auto" />
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                  ● Pontos Abertos Agora
                </span>
              </div>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between rounded-2xl bg-black/25 p-3.5">
                  <div>
                    <div className="text-sm font-extrabold">🍗 Assadeira Brasa de Ouro</div>
                    <div className="text-xs text-white/70">Frango inteiro + Farofa • 25–35 min</div>
                  </div>
                  <span className="font-extrabold text-[#FDBA74]">R$ 48,00</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-black/25 p-3.5">
                  <div>
                    <div className="text-sm font-extrabold">🍢 Churrasquinho do Zé</div>
                    <div className="text-xs text-white/70">Combo 5 Espetos Mistos • 20–30 min</div>
                  </div>
                  <span className="font-extrabold text-[#FDBA74]">R$ 45,00</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-black/25 p-3.5">
                  <div>
                    <div className="text-sm font-extrabold">🔥 Rainha dos Assados</div>
                    <div className="text-xs text-white/70">Combo Domingo Família • 30–40 min</div>
                  </div>
                  <span className="font-extrabold text-[#FDBA74]">R$ 79,90</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2ª SEÇÃO — RÁPIDA EXPLICAÇÃO DO APP EM PASSOS */}
      <section id="objetivo" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9481C]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#D9481C]">
            <Sparkles className="h-3.5 w-3.5" /> Nosso Objetivo
          </span>
          <h2 className="mt-3 text-2xl font-black text-[#1E1B18] sm:text-4xl">
            Do bairro para a sua mesa em 3 passos simples
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#6B625A] sm:text-base">
            O <strong>Ao Ponto Delivery</strong> conecta você diretamente às assadeiras e churrasquinhos parceiros do seu bairro — valorizando o comércio local com preço justo.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-[#E8DFD1] bg-[#FFFDF9] p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D9481C]/10 text-xl font-black text-[#D9481C]">
              1
            </div>
            <h3 className="mt-4 text-lg font-extrabold">Escolha seu Bairro</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B625A]">
              Detectamos seu estado automaticamente. Escolha sua cidade e bairro e descubra os pontos abertos pertinho de você (sempre em ordem justa e variada!).
            </p>
          </div>

          <div className="rounded-3xl border border-[#E8DFD1] bg-[#FFFDF9] p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D9481C]/10 text-xl font-black text-[#D9481C]">
              2
            </div>
            <h3 className="mt-4 text-lg font-extrabold">Monte seu Pedido</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B625A]">
              Abra o cardápio da loja, escolha frango assado, espetinhos, maionese, farofa ou bebidas e adicione observações do jeitinho que você gosta.
            </p>
          </div>

          <div className="rounded-3xl border border-[#E8DFD1] bg-[#FFFDF9] p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D9481C]/10 text-xl font-black text-[#D9481C]">
              3
            </div>
            <h3 className="mt-4 text-lg font-extrabold">Pague Fácil &amp; Receba</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B625A]">
              Pague direto para a loja via Pix, Cartão ou Dinheiro na entrega e acompanhe seu pedido até chegar quentinho na sua porta!
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onEnterApp}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#D9481C] px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#D9481C]/25 transition hover:bg-[#B43812]"
          >
            <ShoppingBag className="h-4 w-4" /> Abrir App Ao Ponto Delivery
          </button>
        </div>
      </section>
      </main>

      {/* RODAPÉ */}
      <footer className="border-t border-[#E8DFD1] bg-[#1E1B18] px-4 py-10 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <img src="/logo-branca.png" alt="Ao Ponto Delivery" className="h-9 w-auto" />
            <p className="text-xs text-white/60">
              Conectando você ao melhor frango assado e churrasquinho do bairro.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-bold text-white/80">
            <button type="button" onClick={() => setLegalModal('lgpd')} className="hover:text-[#FB923C]">
              LGPD &amp; Privacidade
            </button>
            <button type="button" onClick={() => setLegalModal('termos')} className="hover:text-[#FB923C]">
              Termos de Uso
            </button>
            <button type="button" onClick={openWhatsApp} className="text-[#4ADE80] hover:underline">
              Contato WhatsApp
            </button>
          </div>
        </div>
      </footer>

      {/* Modal LGPD / Termos de Uso */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 text-[#1E1B18] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h3 id="legal-modal-title" className="text-lg font-extrabold">
                {legalModal === 'lgpd' ? 'Política de Privacidade (LGPD)' : 'Termos de Uso — Ao Ponto Delivery'}
              </h3>
              <button type="button" aria-label="Fechar modal" onClick={() => setLegalModal(null)} className="rounded-lg p-1 hover:bg-gray-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#4A433C]">
              {legalModal === 'lgpd' ? (
                <>
                  <p>
                    Em conformidade com a <strong>Lei Geral de Proteção de Dados (Lei nº 13.709/2018)</strong>, o <strong>Ao Ponto Delivery</strong> coleta apenas os dados estritamente necessários para identificar seu bairro, registrar seus pedidos e entregar com segurança (nome, telefone, e-mail e endereço de entrega).
                  </p>
                  <p>
                    Seus dados de pedido são compartilhados exclusivamente com o estabelecimento escolhido por você para preparo e entrega. Você pode solicitar exclusão da sua conta a qualquer momento pelo nosso WhatsApp de suporte.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    O <strong>Ao Ponto Delivery</strong> é uma plataforma tecnológica que conecta consumidores a estabelecimentos parceiros de frango assado e churrasquinho cadastrados no ecossistema Ao Ponto Lojas.
                  </p>
                  <p>
                    O preparo, qualidade dos alimentos, prazos de entrega e recebimento dos pagamentos são de responsabilidade direta de cada estabelecimento escolhido no aplicativo.
                  </p>
                </>
              )}
            </div>
            <div className="mt-5 text-right">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-xl bg-[#D9481C] px-5 py-2 text-xs font-extrabold text-white"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
