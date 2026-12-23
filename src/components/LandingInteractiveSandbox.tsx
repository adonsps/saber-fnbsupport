'use client';

import React, { useState } from 'react';
import {
  ArrowCounterClockwise,
  CheckCircle,
  CookingPot,
  Minus,
  Plus,
  QrCode,
  User,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { Button } from '@/components/ui';
import { Link000 } from '@/components/ui/skiper-ui/skiper40';
import { formatIdr } from '@/lib/utils';
import { triggerCausalHaptic } from '@/lib/apple-motion';

type SandboxStage = 'idle' | 'stock_check' | 'awaiting_payment' | 'cooking';

interface DemoDish {
  id: string;
  name: string;
  priceIdr: number;
}

const DEMO_DISHES: DemoDish[] = [
  { id: 'kopi-aren', name: 'Kopi Susu Gula Aren', priceIdr: 24000 },
  { id: 'nasgor-sei', name: 'Nasi Goreng Sei Sapi', priceIdr: 48000 },
  { id: 'croissant', name: 'Butter Croissant Hangat', priceIdr: 28000 },
  { id: 'matcha', name: 'Es Matcha Ceremonial', priceIdr: 32000 },
];

const INITIAL_CART: Record<string, number> = {
  'kopi-aren': 1,
  'nasgor-sei': 1,
};

interface LandingInteractiveSandboxProps {
  demoName: string;
  demoSlug: string;
  busy: boolean;
  onOpenCashierDemo: () => void;
}

export function LandingInteractiveSandbox({
  demoName,
  demoSlug,
  busy,
  onOpenCashierDemo,
}: LandingInteractiveSandboxProps) {
  const [stage, setStage] = useState<SandboxStage>('idle');
  const [cart, setCart] = useState<Record<string, number>>(INITIAL_CART);

  const selectedItems = DEMO_DISHES.filter((d) => (cart[d.id] || 0) > 0).map((d) => ({
    ...d,
    qty: cart[d.id] || 0,
  }));

  const totalQty = selectedItems.reduce((sum, item) => sum + item.qty, 0);
  const totalIdr = selectedItems.reduce((sum, item) => sum + item.priceIdr * item.qty, 0);

  const adjustQty = (id: string, delta: number) => {
    if (stage !== 'idle') return;
    triggerCausalHaptic(5);
    setCart((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  const handlePlaceOrder = () => {
    if (totalQty === 0) return;
    triggerCausalHaptic(8);
    setStage('stock_check');
  };

  const handleConfirmStock = () => {
    triggerCausalHaptic(8);
    setStage('awaiting_payment');
  };

  const handleMarkPaidAndCook = () => {
    triggerCausalHaptic(10);
    setStage('cooking');
  };

  const handleReset = () => {
    triggerCausalHaptic(6);
    setStage('idle');
    setCart(INITIAL_CART);
  };

  const stageStepIndex =
    stage === 'idle' ? 0 : stage === 'stock_check' ? 1 : stage === 'awaiting_payment' ? 2 : 3;

  return (
    <section
      id="simulasi-langsung"
      data-gsap-sandbox
      aria-labelledby="sandbox-heading"
      className="mt-14 scroll-mt-24 border-t border-sky-200 pt-14"
    >
      {/* Section Header */}
      <div
        data-gsap-sandbox-intro
        className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
      >
        <div className="max-w-[54ch]">
          <h2 id="sandbox-heading" className="hig-title-2 text-ink-primary">
            Coba alur pesan sampai dapur sekarang.
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
            Pilih menu di sisi pelanggan, lalu konfirmasi di sisi kasir untuk melihat tiket dan kabar WhatsApp bergerak seketika.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {stage !== 'idle' && (
            <button
              type="button"
              onClick={handleReset}
              className="apple-interactive inline-flex min-h-[44px] items-center gap-2 rounded-full border border-sky-300 bg-cloud px-4 py-2 text-sm font-semibold text-ink-primary hover:bg-sky-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 motion-safe:transition-colors"
            >
              <ArrowCounterClockwise aria-hidden="true" weight="bold" className="h-4 w-4" />
              <span>Ulangi simulasi</span>
            </button>
          )}
        </div>
      </div>

      {/* Progress Indicator Strip */}
      <ol className="mt-7 grid grid-cols-3 gap-2 border-y border-sky-200 py-3 text-xs sm:text-sm">
        {[
          { num: '1', label: 'Tamu kirim pesanan' },
          { num: '2', label: 'Kasir cek stok & QRIS' },
          { num: '3', label: 'Masak & kabar WhatsApp' },
        ].map((s, idx) => {
          const active = stageStepIndex >= idx + 1;
          const current = stageStepIndex === idx;
          return (
            <li
              key={s.num}
              className={
                active
                  ? 'flex items-center gap-2 font-semibold text-ink-primary'
                  : current
                  ? 'flex items-center gap-2 font-semibold text-scarlet-600'
                  : 'flex items-center gap-2 text-ink-secondary'
              }
            >
              <span
                className={
                  active
                    ? 'flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink-primary font-mono text-xs text-cloud'
                    : current
                    ? 'flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-scarlet-600 font-mono text-xs text-cloud'
                    : 'flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100 font-mono text-xs text-ink-secondary'
                }
              >
                {s.num}
              </span>
              <span className="truncate">{s.label}</span>
            </li>
          );
        })}
      </ol>

      {/* Single-Layer Split Frame — Left: Customer Mobile Menu | Right: Live Cashier & WhatsApp */}
      <div
        data-gsap-sandbox-board
        className="mt-6 grid grid-cols-1 divide-y divide-sky-200 overflow-hidden rounded-3xl border border-sky-200 bg-cloud shadow-sm lg:grid-cols-12 lg:divide-x lg:divide-y-0"
      >
        {/* LEFT PANE: Sisi Pelanggan */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-sky-100 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                  <User aria-hidden="true" weight="bold" className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink-primary">Sisi Pelanggan</p>
                  <p className="text-xs text-ink-secondary">{demoName}, Meja 04</p>
                </div>
              </div>
              <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800">
                Browser HP
              </span>
            </div>

            {stage === 'idle' && (
              <div className="mt-4 divide-y divide-sky-100">
                {DEMO_DISHES.map((dish) => {
                  const qty = cart[dish.id] || 0;
                  return (
                    <div
                      key={dish.id}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink-primary">
                          {dish.name}
                        </p>
                        <p className="text-xs font-medium tabular-nums text-ink-secondary">
                          {formatIdr(dish.priceIdr)}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          aria-label={`Kurangi ${dish.name}`}
                          disabled={qty === 0}
                          onClick={() => adjustQty(dish.id, -1)}
                          className="apple-interactive flex h-9 w-9 items-center justify-center rounded-lg border border-sky-200 bg-cloud text-ink-primary hover:bg-sky-50 active:scale-[0.96] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 motion-safe:transition-colors"
                        >
                          <Minus aria-hidden="true" weight="bold" className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center font-mono text-sm font-bold tabular-nums text-ink-primary">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Tambah ${dish.name}`}
                          onClick={() => adjustQty(dish.id, 1)}
                          className="apple-interactive flex h-9 w-9 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-ink-primary hover:bg-sky-100 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 motion-safe:transition-colors"
                        >
                          <Plus aria-hidden="true" weight="bold" className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {stage === 'stock_check' && (
              <div className="mt-6 rounded-2xl bg-sky-50/80 p-5">
                <p className="text-sm font-bold text-ink-primary">
                  Pesanan #ORD-204 terkirim ke kasir
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  Dapur sedang memeriksa ketersediaan bahan. Klik tombol konfirmasi di sisi kasir sebelah kanan.
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-sky-200/70 pt-3 text-xs text-ink-primary">
                  {selectedItems.map((item) => (
                    <li key={item.id} className="flex justify-between tabular-nums">
                      <span>
                        {item.qty}x {item.name}
                      </span>
                      <span className="font-semibold">{formatIdr(item.priceIdr * item.qty)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {stage === 'awaiting_payment' && (
              <div className="mt-6 rounded-2xl bg-sky-50/80 p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-ink-primary">Tagihan QRIS siap dibayar</p>
                  <span className="font-mono text-sm font-bold tabular-nums text-scarlet-600">
                    {formatIdr(totalIdr)}
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-4 border-t border-sky-200/70 pt-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-cloud border border-sky-200 text-ink-primary">
                    <QrCode aria-hidden="true" weight="duotone" className="h-10 w-10" />
                  </div>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    Stok dapur terkonfirmasi. Tamu scan QRIS toko langsung masuk ke rekening pemilik tanpa perantara, lalu kasir menandai lunas.
                  </p>
                </div>
              </div>
            )}

            {stage === 'cooking' && (
              <div className="mt-6 rounded-2xl bg-sky-50/80 p-5">
                <div className="flex items-center gap-2 text-signal-green">
                  <CheckCircle aria-hidden="true" weight="fill" className="h-5 w-5" />
                  <p className="text-sm font-bold text-ink-primary">
                    Pembayaran lunas, pesanan sedang dimasak
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Nota digital dan kabar status masak otomatis terkirim ke WhatsApp pelanggan. Hidangan segera diantar ke Meja 04.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 border-t border-sky-100 pt-4">
            {stage === 'idle' ? (
              <Button
                type="button"
                variant="scarlet"
                size="lg"
                disabled={totalQty === 0}
                onClick={handlePlaceOrder}
                className="min-h-[48px] w-full justify-between rounded-xl px-5 text-sm font-semibold shadow-sm"
              >
                <span>Kirim Pesanan (Meja 04)</span>
                <span className="font-mono tabular-nums">{formatIdr(totalIdr)}</span>
              </Button>
            ) : (
              <div className="flex items-center justify-between text-xs text-ink-secondary">
                <span>Total pesanan Meja 04</span>
                <span className="font-mono text-sm font-bold tabular-nums text-ink-primary">
                  {formatIdr(totalIdr)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANE: Sisi Kasir & Dapur + WhatsApp Preview */}
        <div className="flex flex-col justify-between bg-sky-50/40 p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-sky-200/80 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-scarlet-50 text-scarlet-600">
                  <CookingPot aria-hidden="true" weight="bold" className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink-primary">Sisi Kasir &amp; Dapur</p>
                  <p className="text-xs text-ink-secondary">Papan antrean real-time pemilik resto</p>
                </div>
              </div>
              <span className="rounded-lg bg-cloud px-2.5 py-1 text-xs font-semibold text-ink-secondary border border-sky-200">
                {stage === 'idle'
                  ? 'Menunggu pesanan'
                  : stage === 'stock_check'
                  ? '1 Cek Stok'
                  : stage === 'awaiting_payment'
                  ? '1 Menunggu Bayar'
                  : '1 Sedang Dimasak'}
              </span>
            </div>

            {/* 3 Mini Kanban Columns (Hairline Wells, No Nested Cards) */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { key: 'stock_check', title: 'Cek Stok Dapur' },
                { key: 'awaiting_payment', title: 'Menunggu Bayar' },
                { key: 'cooking', title: 'Sedang Dimasak' },
              ].map((col) => {
                const isHere = stage === col.key;
                return (
                  <div
                    key={col.key}
                    className={
                      isHere
                        ? 'rounded-2xl border border-sky-300 bg-cloud p-4 shadow-sm'
                        : 'rounded-2xl border border-dashed border-sky-200 bg-cloud/50 p-4'
                    }
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-ink-primary">{col.title}</span>
                      <span className="font-mono font-bold tabular-nums text-ink-secondary">
                        {isHere ? '1' : '0'}
                      </span>
                    </div>

                    {isHere ? (
                      <div className="mt-3 space-y-3 border-t border-sky-100 pt-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-ink-primary">
                            #ORD-204
                          </span>
                          <span className="text-xs font-semibold text-sky-700">Meja 04</span>
                        </div>
                        <ul className="space-y-1 text-xs text-ink-secondary">
                          {selectedItems.map((item) => (
                            <li key={item.id} className="truncate">
                              {item.qty}x {item.name}
                            </li>
                          ))}
                        </ul>
                        <p className="font-mono text-xs font-bold tabular-nums text-ink-primary">
                          {formatIdr(totalIdr)}
                        </p>

                        {col.key === 'stock_check' && (
                          <Button
                            type="button"
                            variant="scarlet"
                            size="sm"
                            onClick={handleConfirmStock}
                            className="min-h-[40px] w-full rounded-lg text-xs font-semibold"
                          >
                            Konfirmasi Stok
                          </Button>
                        )}

                        {col.key === 'awaiting_payment' && (
                          <Button
                            type="button"
                            variant="sky"
                            size="sm"
                            onClick={handleMarkPaidAndCook}
                            className="min-h-[40px] w-full rounded-lg text-xs font-semibold"
                          >
                            Tandai Lunas &amp; Masak
                          </Button>
                        )}

                        {col.key === 'cooking' && (
                          <p className="rounded-lg bg-sky-50 px-2.5 py-1.5 text-center text-xs font-semibold text-signal-green">
                            Dapur memproses
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="mt-4 text-xs text-ink-muted">
                        {stage === 'idle' && col.key === 'stock_check'
                          ? 'Klik Kirim Pesanan di kiri.'
                          : 'Belum ada tiket.'}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live WhatsApp Notification Strip */}
          <div className="mt-6 flex items-start gap-3 border-t border-sky-200/80 pt-4">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cloud text-signal-green border border-sky-200">
              <WhatsappLogo aria-hidden="true" weight="fill" className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1 text-xs leading-relaxed">
              <p className="font-semibold text-ink-primary">
                {stage === 'idle'
                  ? 'Notifikasi WhatsApp otomatis siap memantau pesanan'
                  : stage === 'stock_check'
                  ? 'WhatsApp ke Kasir: Pesanan baru #ORD-204 dari Meja 04 masuk.'
                  : stage === 'awaiting_payment'
                  ? 'WhatsApp ke Tamu: Stok tersedia, silakan selesaikan QRIS #ORD-204.'
                  : 'WhatsApp ke Tamu: Pembayaran diterima, pesanan #ORD-204 sedang dimasak.'}
              </p>
              <p className="mt-0.5 text-ink-secondary">
                {stage === 'idle'
                  ? 'Tanpa perlu setel bot sendiri. Pesan terkirim otomatis ke pemilik dan pelanggan.'
                  : `Total tagihan ${formatIdr(totalIdr)}, 0% potongan komisi aplikasi.`}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Direct Full-Demo Links with Skiper40 Kinetic Underlines */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-sm">
        <p className="text-ink-secondary">
          Ingin mencoba langsung dengan data penuh toko contoh ({demoName})?
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <Link000
            href={`/${demoSlug}?table=Demo`}
            onPointerDown={() => triggerCausalHaptic(6)}
            className="py-1 font-semibold text-sky-700 hover:text-ink-primary"
          >
            Buka menu contoh penuh
          </Link000>
          <button
            type="button"
            disabled={busy}
            onClick={onOpenCashierDemo}
            className="apple-interactive py-1 font-semibold text-ink-primary underline-offset-4 hover:text-scarlet-600 hover:underline disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            Buka kasir contoh penuh
          </button>
        </div>
      </div>
    </section>
  );
}
