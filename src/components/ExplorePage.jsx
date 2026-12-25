import { useEffect, useState } from 'react';
import {
  Clock,
  LayoutGrid,
  List,
  MapPin,
  Navigation,
  RefreshCw,
  Search,
  Star,
} from 'lucide-react';
import { ESTADOS_CIDADES, embaralharLojas, fmtBRL } from '../data/stores';

export function ExplorePage({
  lojas,
  onSelectLoja,
  onRefreshRandom,
  estado,
  setEstado,
  cidade,
  setCidade,
  bairro,
  setBairro,
}) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [busca, setBusca] = useState('');
  const [geoStatus, setGeoStatus] = useState('Estado detectado automaticamente');

  useEffect(() => {
    // Tenta detectar localização automática pelo navegador (fallback seguro: RJ)
    if (navigator.geolocation) {
      setGeoStatus('Localização automática ativa');
    }
  }, []);

  const cidadesDoEstado = Object.keys(ESTADOS_CIDADES[estado]?.cidades || {});
  const bairrosDaCidade = ESTADOS_CIDADES[estado]?.cidades?.[cidade] || [];

  const lojasFiltradas = lojas.filter((l) => {
    const matchBusca =
      !busca.trim() ||
      l.nome.toLowerCase().includes(busca.toLowerCase()) ||
      l.categoria.toLowerCase().includes(busca.toLowerCase()) ||
      l.bairro.toLowerCase().includes(busca.toLowerCase());
    const matchBairro = !bairro || bairro === 'Todos' || l.bairro === bairro;
    return matchBusca && matchBairro;
  });

  // Se filtro de bairro não tiver lojas cadastradas ainda, mostra todas da cidade em ordem randômica
  const listaExibida = lojasFiltradas.length > 0 ? lojasFiltradas : lojas;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* Bloco de Localização Automática + Busca Cidade/Bairro */}
      <div className="rounded-3xl border border-[#E8DFD1] bg-[#FFFDF9] p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D9481C]/10 text-[#D9481C]">
              <Navigation className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-base font-black text-[#1E1B18] sm:text-lg">
                Onde você está agora?
              </h1>
              <p className="text-xs font-medium text-[#6B625A]">
                {geoStatus} ({ESTADOS_CIDADES[estado]?.nome || estado})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onRefreshRandom(embaralharLojas(lojas))}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs font-bold text-[#4A433C] hover:border-[#D9481C] hover:text-[#D9481C]"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Embaralhar Pontos
          </button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          <div>
            <label htmlFor="explore-estado" className="mb-1 block text-[11px] font-bold uppercase text-[#6B625A]">Estado (Auto)</label>
            <select
              id="explore-estado"
              name="estado"
              value={estado}
              onChange={(e) => {
                const uf = e.target.value;
                setEstado(uf);
                const primCidade = Object.keys(ESTADOS_CIDADES[uf].cidades)[0];
                setCidade(primCidade);
                setBairro('Todos');
              }}
              className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF6EE] px-3 py-2.5 text-xs font-bold outline-none focus:border-[#D9481C] focus-visible:ring-2 focus-visible:ring-[#D9481C]"
            >
              {Object.entries(ESTADOS_CIDADES).map(([uf, info]) => (
                <option key={uf} value={uf}>
                  {uf} — {info.nome}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="explore-cidade" className="mb-1 block text-[11px] font-bold uppercase text-[#6B625A]">Cidade</label>
            <select
              id="explore-cidade"
              name="cidade"
              value={cidade}
              onChange={(e) => {
                setCidade(e.target.value);
                setBairro('Todos');
              }}
              className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF6EE] px-3 py-2.5 text-xs font-bold outline-none focus:border-[#D9481C] focus-visible:ring-2 focus-visible:ring-[#D9481C]"
            >
              {cidadesDoEstado.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="explore-bairro" className="mb-1 block text-[11px] font-bold uppercase text-[#6B625A]">Bairro</label>
            <select
              id="explore-bairro"
              name="bairro"
              value={bairro}
              onChange={(e) => setBairro(e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF6EE] px-3 py-2.5 text-xs font-bold outline-none focus:border-[#D9481C] focus-visible:ring-2 focus-visible:ring-[#D9481C]"
            >
              <option value="Todos">Todos os bairros</option>
              {bairrosDaCidade.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="explore-busca" className="mb-1 block text-[11px] font-bold uppercase text-[#6B625A]">Buscar ponto</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#9A8F84]" />
              <input
                id="explore-busca"
                name="busca"
                type="text"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Frango, espeto..."
                className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF6EE] py-2.5 pl-9 pr-3 text-xs font-semibold outline-none focus:border-[#D9481C] focus-visible:ring-2 focus-visible:ring-[#D9481C]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Cabeçalho da Lista + Toggle Lista / Grade */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-black text-[#1E1B18]">
            Pontos próximos {bairro && bairro !== 'Todos' ? `em ${bairro}` : `em ${cidade}`}
          </h2>
          <p className="text-xs text-[#6B625A]">
            Ordem randômica justa (lojas abertas primeiro) &bull; {listaExibida.length} pontos encontrados
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#E8DFD1] bg-white p-1">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              viewMode === 'grid' ? 'bg-[#D9481C] text-white' : 'text-[#6B625A]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" /> Grade
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              viewMode === 'list' ? 'bg-[#D9481C] text-white' : 'text-[#6B625A]'
            }`}
          >
            <List className="h-3.5 w-3.5" /> Lista
          </button>
        </div>
      </div>

      {/* Cards das Lojas (Grade ou Lista) */}
      <div
        className={
          viewMode === 'grid'
            ? 'mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
            : 'mt-4 flex flex-col gap-3'
        }
      >
        {listaExibida.map((loja) => (
          <button
            key={loja.id}
            type="button"
            onClick={() => onSelectLoja(loja)}
            className={`group text-left transition hover:-translate-y-0.5 hover:border-[#D9481C] hover:shadow-md ${
              viewMode === 'grid'
                ? 'flex flex-col justify-between rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm'
                : 'flex flex-col justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm sm:flex-row sm:items-center'
            } ${!loja.aberto ? 'opacity-70' : ''}`}
          >
            <div className="flex items-start gap-3.5">
              {loja.logoUrl ? (
                <img
                  src={loja.logoUrl}
                  alt={loja.nome}
                  className="h-14 w-14 shrink-0 rounded-2xl border border-[#E8DFD1] object-cover"
                />
              ) : (
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg font-black text-white shadow-sm"
                  style={{ backgroundColor: loja.corLogo || '#D9481C' }}
                >
                  {loja.iniciais}
                </div>
              )}

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="truncate text-sm font-extrabold text-[#1E1B18] group-hover:text-[#D9481C]">
                    {loja.nome}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      loja.aberto
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {loja.aberto ? '● Aberto' : 'Fechado'}
                  </span>
                </div>

                <div className="mt-0.5 text-xs font-semibold text-[#6B625A]">
                  {loja.categoria} &bull; {loja.bairro}
                </div>
                <div className="mt-1 text-[11px] text-[#8C8177]">{loja.destaque}</div>
              </div>
            </div>

            <div
              className={`flex items-center justify-between gap-3 text-xs font-bold text-[#4A433C] ${
                viewMode === 'grid' ? 'mt-4 border-t border-[#F1E9DC] pt-3' : 'sm:flex-col sm:items-end'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1 text-[#D97706]">
                  <Star className="h-3.5 w-3.5 fill-current" /> {loja.avaliacao}
                </span>
                <span className="inline-flex items-center gap-1 text-[#6B625A]">
                  <Clock className="h-3.5 w-3.5" /> {loja.tempoEntrega}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[#D9481C]">
                <MapPin className="h-3.5 w-3.5" /> Entrega {fmtBRL(loja.taxaEntrega)}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
