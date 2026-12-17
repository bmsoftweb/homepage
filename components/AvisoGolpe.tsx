'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ShieldAlert, X } from 'lucide-react';

/** Alerta de golpe de cobrança em nome da BMsoft, aberto ao entrar na homepage (uma vez por sessão do navegador) */
export default function AvisoGolpe() {
  const [aberto, setAberto] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem('aviso-golpe-visto')) return;
    setAberto(true);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    botao.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && fechar();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [aberto]);

  function fechar() {
    sessionStorage.setItem('aviso-golpe-visto', '1');
    setAberto(false);
  }

  if (!aberto) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={fechar}>
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="aviso-golpe-titulo"
        aria-describedby="aviso-golpe-texto"
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-red-400/40 bg-red-700 text-white shadow-2xl shadow-red-900/50"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={fechar} aria-label="Fechar aviso" className="absolute top-3 right-3 p-1.5 rounded-lg text-red-100 hover:bg-white/15 hover:text-white">
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-white/15">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <h2 id="aviso-golpe-titulo" className="text-xl md:text-2xl font-bold">Atenção: tentativa de golpe</h2>
          </div>

          <div id="aviso-golpe-texto" className="space-y-3 text-sm md:text-base leading-relaxed text-red-50">
            <p>
              Existem empresas <strong className="text-white">se passando pela BMsoft</strong>, informando uma suposta
              pendência financeira e pedindo o pagamento de boleto.
            </p>
            <p className="font-semibold text-white">
              Isso é golpe. Somente a BMsoft, pelo seu canal de atendimento, faz a cobrança.
            </p>
            <p>
              Fique atento ao nome da empresa, aos endereços de e-mail, ao número de WhatsApp etc.
            </p>
            <p>
              Se tiver dúvidas sobre alguma cobrança, entre em contato imediatamente com a BMsoft:
            </p>
            <ul className="rounded-xl bg-black/20 px-4 py-3 space-y-1 text-white">
              <li>Telefone: <strong>(47) 3521-7062</strong></li>
              <li>
                WhatsApp:{' '}
                <a href="https://wa.me/5547991166107" target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2">
                  (47) 99116-6107
                </a>
              </li>
              <li>E-mail: <strong>financeiro@bmsoft.com.br</strong></li>
            </ul>
          </div>

          <button
            ref={botao}
            onClick={fechar}
            className="mt-6 w-full rounded-xl bg-white py-3 font-bold text-red-700 hover:bg-red-50 transition-colors"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
