import { useEffect, useState } from 'react';
import { ClipboardList, Home, LogIn, User } from 'lucide-react';
import { SplashScreen } from './components/SplashScreen';
import { LandingPage } from './components/LandingPage';
import { ExplorePage } from './components/ExplorePage';
import { StorePage } from './components/StorePage';
import { AuthModal } from './components/AuthModal';
import { CheckoutFlow } from './components/CheckoutFlow';
import { buscarStatusPedidosCliente, carregarLojasConectadas, fmtBRL, normalizarSlug } from './data/stores';

const USER_KEY = 'aoponto_delivery_user_v1';
const ORDERS_KEY = 'aoponto_delivery_orders_v1';

export default function App() {
  const isPwaMode =
    typeof window !== 'undefined' &&
    (window.matchMedia('(display-mode: standalone)').matches ||
      window.location.search.includes('pwa=1'));

  const [showSplash, setShowSplash] = useState(isPwaMode);
  const [screen, setScreen] = useState(isPwaMode ? 'explore' : 'landing'); // 'landing' | 'explore' | 'loja' | 'pedido' | 'entrega' | 'pagamento' | 'finalizado' | 'meus-pedidos'
  const [lojas, setLojas] = useState([]);
  const [selectedLoja, setSelectedLoja] = useState(null);
  const [cart, setCart] = useState([]);
  const [estado, setEstado] = useState('RJ');
  const [cidade, setCidade] = useState('Rio de Janeiro');
  const [bairro, setBairro] = useState('Todos');
  const [authOpen, setAuthOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || 'null');
    } catch {
      return null;
    }
  });

  const [myOrders, setMyOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    carregarLojasConectadas().then((lista) => {
      setLojas(lista);
      try {
        const params = new URLSearchParams(window.location.search);
        const lojaParam = normalizarSlug(params.get('loja'));
        if (lojaParam && Array.isArray(lista) && lista.length > 0) {
          const encontrada = lista.find(
            (l) => normalizarSlug(l.slug) === lojaParam || String(l.id) === params.get('loja') || normalizarSlug(l.nome) === lojaParam
          );
          if (encontrada) {
            setSelectedLoja(encontrada);
            setShowSplash(false);
            setScreen('loja');
          } else {
            setShowSplash(false);
            setScreen('explore');
          }
        }
      } catch (_) {}
    });

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  useEffect(() => {
    if (screen !== 'meus-pedidos' || myOrders.length === 0) return;
    let cancelado = false;
    buscarStatusPedidosCliente(myOrders).then((mapa) => {
      if (cancelado || !mapa || Object.keys(mapa).length === 0) return;
      setMyOrders((prev) => {
        const atualizado = prev.map((o) =>
          o.supabaseId && mapa[o.supabaseId]
            ? { ...o, status: mapa[o.supabaseId].statusRotulo, statusCodigo: mapa[o.supabaseId].statusCodigo }
            : o
        );
        try {
          localStorage.setItem(ORDERS_KEY, JSON.stringify(atualizado));
        } catch {}
        return atualizado;
      });
    });
    return () => {
      cancelado = true;
    };
  }, [screen]);

  const handleInstallPwa = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      setShowSplash(true);
      setScreen('explore');
    } else {
      // Simula abertura do PWA com Splash Screen 1.5s fade-in/out
      setShowSplash(true);
      setScreen('explore');
    }
  };

  const handleSaveUser = (u) => {
    setUser(u);
    localStorage.setItem(USER_KEY, JSON.stringify(u));
  };

  const handleAddToCart = (prod) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === prod.id);
      if (ex) return prev.map((i) => (i.id === prod.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...prod, qty: 1 }];
    });
  };

  const handleRemoveFromCart = (prodId) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === prodId ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const handleOrderComplete = (order) => {
    const next = [order, ...myOrders];
    setMyOrders(next);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(next));
    setCart([]);
  };

  return (
    <>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#D9481C] focus:px-4 focus:py-2 focus:text-xs focus:font-extrabold focus:text-white focus:shadow-lg"
      >
        Pular para o conteúdo principal
      </a>

      {screen === 'landing' ? (
        <LandingPage
          onEnterApp={() => {
            setShowSplash(true);
            setScreen('explore');
          }}
          canInstallPwa={Boolean(deferredPrompt)}
          onInstallPwa={handleInstallPwa}
        />
      ) : (
        <div className="min-h-screen bg-[#FAF6EE] text-[#1E1B18]">
          {/* Header do App */}
          <header className="sticky top-0 z-30 border-b border-[#E8DFD1] bg-[#FAF6EE]/95 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
              <button
                type="button"
                aria-label="Ir para o início do Ao Ponto Delivery"
                onClick={() => setScreen('explore')}
                className="flex items-center py-2"
              >
                <img src="/logo-cor.png" alt="Ao Ponto Delivery" style={{ width: '140px', height: 'auto' }} className="object-contain" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setScreen('landing')}
                  className="hidden items-center gap-1 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs font-bold text-[#6B625A] hover:text-[#D9481C] sm:inline-flex"
                >
                  <Home className="h-3.5 w-3.5" /> Site
                </button>
                <button
                  type="button"
                  onClick={() => setScreen('meus-pedidos')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs font-bold text-[#4A433C] hover:border-[#D9481C]"
                >
                  <ClipboardList className="h-3.5 w-3.5 text-[#D9481C]" />
                  Pedidos {myOrders.length > 0 && `(${myOrders.length})`}
                </button>
                <button
                  type="button"
                  onClick={() => setAuthOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#D9481C] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#B43812]"
                >
                  {user ? <User className="h-3.5 w-3.5" /> : <LogIn className="h-3.5 w-3.5" />}
                  {user ? user.nome.split(' ')[0] : 'Entrar'}
                </button>
              </div>
            </div>
          </header>

          <main id="main-content">
          {screen === 'explore' && (
            <ExplorePage
              lojas={lojas}
              onRefreshRandom={setLojas}
              estado={estado}
              setEstado={setEstado}
              cidade={cidade}
              setCidade={setCidade}
              bairro={bairro}
              setBairro={setBairro}
              onSelectLoja={(loja) => {
                setSelectedLoja(loja);
                setCart([]);
                setScreen('loja');
              }}
            />
          )}

          {screen === 'loja' && selectedLoja && (
            <StorePage
              loja={selectedLoja}
              cart={cart}
              onAdd={handleAddToCart}
              onRemove={handleRemoveFromCart}
              onBack={() => setScreen('explore')}
              onGoToOrder={() => setScreen('pedido')}
            />
          )}

          {['pedido', 'entrega', 'pagamento', 'finalizado'].includes(screen) && selectedLoja && (
            <CheckoutFlow
              step={screen}
              setStep={setScreen}
              loja={selectedLoja}
              cart={cart}
              user={user}
              onOpenAuth={() => setAuthOpen(true)}
              onOrderComplete={handleOrderComplete}
              onBackToExplore={() => setScreen('explore')}
            />
          )}

          {screen === 'meus-pedidos' && (
            <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
              <div className="flex items-center justify-between">
                <h1 className="text-xl font-black">Meus Pedidos</h1>
                <button
                  type="button"
                  onClick={() => setScreen('explore')}
                  className="text-xs font-bold text-[#D9481C] hover:underline"
                >
                  + Fazer novo pedido
                </button>
              </div>

              {myOrders.length === 0 ? (
                <div className="mt-6 rounded-3xl border border-[#E8DFD1] bg-[#FFFDF9] p-8 text-center text-sm text-[#6B625A]">
                  Você ainda não fez nenhum pedido. Escolha um ponto no seu bairro e experimente! 🍗
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {myOrders.map((o) => (
                    <div
                      key={o.codigo}
                      className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <strong className="text-sm text-[#1E1B18]">
                          #{o.codigo} &bull; {o.lojaNome}
                        </strong>
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
                          {o.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#6B625A]">{o.itensTexto}</p>
                      <div className="mt-2 flex items-center justify-between text-xs font-bold text-[#4A433C]">
                        <span>{o.endereco}</span>
                        <span className="text-[#D9481C]">{fmtBRL(o.total)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          </main>
        </div>
      )}

      {authOpen && (
        <AuthModal
          initialUser={user}
          onClose={() => setAuthOpen(false)}
          onAuthSuccess={handleSaveUser}
        />
      )}
    </>
  );
}
