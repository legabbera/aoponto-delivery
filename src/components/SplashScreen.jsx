import { useEffect } from 'react';

export function SplashScreen({ onFinish }) {
  useEffect(() => {
    const t = setTimeout(() => {
      onFinish?.();
    }, 3000); // 1.5s fade-in + 1.5s fade-out
    return () => clearTimeout(t);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#D9481C] px-6 text-white">
      <div className="animate-splash-logo flex flex-col items-center gap-4">
        <img
          src="/logo-branca.png"
          alt="Ao Ponto Delivery"
          className="h-24 w-auto object-contain sm:h-28"
        />
        <p className="text-center text-sm font-semibold tracking-wide text-white/90">
          Frango assado &amp; churrasquinho pertinho de você
        </p>
      </div>
    </div>
  );
}
