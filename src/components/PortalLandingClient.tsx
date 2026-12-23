'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CaretDown, CookingPot, SignIn, SignOut, User } from '@phosphor-icons/react';
import { Button, Badge } from '@/components/ui';
import { Link000 } from '@/components/ui/skiper-ui/skiper40';
import { formatIdr } from '@/lib/utils';
import { triggerCausalHaptic } from '@/lib/apple-motion';

gsap.registerPlugin(ScrollTrigger);

export interface PortalMerchantSummary {
  id: string;
  name: string;
  slug: string;
  email?: string;
  ownerName: string;
  ownerWhatsapp: string;
  bankName: string;
  isStoreOpen: boolean;
  isDemo: boolean;
  menuCount: number;
  tableCount: number;
  activeTicketCount: number;
  revenueIdr: number;
  sampleOrderId: string;
}

interface PortalLandingClientProps {
  activeMerchant: PortalMerchantSummary;
  authenticatedMerchant: PortalMerchantSummary | null;
  demoMerchant: PortalMerchantSummary;
  displayHost: string;
  whatsappReady: boolean;
}

const DIRECT_FLOW_STEPS = [
  {
    num: '01',
    title: 'Scan QR di meja',
    detail: 'Tamu membuka kamera ponsel dan langsung melihat katalog menu aktif tanpa instal aplikasi.',
  },
  {
    num: '02',
    title: 'Pesan dan bayar QRIS',
    detail: 'Pesanan dikirim beserta bukti transfer QRIS atau pilihan bayar tunai langsung ke kasir.',
  },
  {
    num: '03',
    title: 'Masuk antrean dapur',
    detail: 'Tiket muncul seketika di layar kasir dan status masak terkirim otomatis lewat WhatsApp.',
  },
];

export function PortalLandingClient({
  activeMerchant,
  authenticatedMerchant,
  demoMerchant,
  displayHost,
  whatsappReady,
}: PortalLandingClientProps) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // 1. Hero staggered editorial entrance
      gsap.from('[data-gsap-hero]', {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // 2. Gentle scroll-scrubbed parallax on hero photography
      gsap.fromTo(
        '[data-gsap-hero-bg]',
        { yPercent: -3, scale: 1.07 },
        {
          yPercent: 7,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-gsap-hero-stage]',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // 3. Direct 3-step flow reveal
      gsap.from('[data-gsap-flow-item]', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-gsap-flow]',
          start: 'top 86%',
          once: true,
        },
      });

      // 4. Workspace modules heading + rows reveal
      gsap.from('[data-gsap-module-intro]', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-gsap-modules]',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-gsap-row]', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-gsap-modules]',
          start: 'top 82%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handleSwitchScope = async (slug: string, redirectTo?: string) => {
    triggerCausalHaptic(8);
    setBusy(true);
    try {
      const res = await fetch('/api/v1/merchants/switch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
      });
      if (res.ok) {
        if (redirectTo) {
          router.push(redirectTo);
        } else {
          router.refresh();
        }
      }
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    triggerCausalHaptic(8);
    setBusy(true);
    try {
      await fetch('/api/v1/auth/logout', { method: 'POST' });
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  const coreModuleGroups = [
    {
      id: 'menu-qr',
      title: 'Menu & QR Meja',
      metric: `${activeMerchant.menuCount} menu, ${activeMerchant.tableCount} meja`,
      summary:
        'Atur daftar hidangan, ketersediaan stok harian, dan lembar kode QR untuk setiap meja pelanggan.',
      highlights: [
        {
          term: 'Katalog & Stok Harian',
          detail: 'Ubah harga, foto hidangan, dan matikan menu yang sedang habis dalam satu ketukan.',
        },
        {
          term: 'Lembar QR Siap Cetak',
          detail: 'Unduh stiker QR meja ukuran A4 atau A5 lengkap dengan informasi Wi-Fi toko.',
        },
        {
          term: 'Pesan Tanpa Aplikasi',
          detail: 'Tamu cukup membuka kamera ponsel di meja untuk memilih menu dan memesan.',
        },
      ],
      actions: [
        { label: 'Kelola Menu', route: '/admin/menu' },
        { label: 'Cetak QR Meja', route: '/admin/tables' },
        { label: 'Layar Tamu', route: `/${activeMerchant.slug}?table=Demo` },
      ],
    },
    {
      id: 'cashier-kitchen',
      title: 'Kasir & Antrean Dapur',
      metric: `${activeMerchant.activeTicketCount} pesanan aktif`,
      summary:
        'Terima pesanan masuk dari meja maupun pesan antar, periksa bukti bayar QRIS, dan perbarui status masak.',
      highlights: [
        {
          term: 'Antrean Pesanan Terpadu',
          detail: 'Pantau tiket pesanan baru, sedang dimasak, hingga siap diantar ke meja pelanggan.',
        },
        {
          term: 'Verifikasi QRIS & Tunai',
          detail: 'Periksa foto bukti transfer QRIS pelanggan atau catat pembayaran tunai di kasir.',
        },
        {
          term: 'Kabar Otomatis WhatsApp',
          detail: 'Pelanggan menerima pesan WhatsApp saat pesanan dikonfirmasi dan siap disajikan.',
        },
      ],
      actions: [
        { label: 'Buka Kasir & Dapur', route: '/cashier/orders' },
      ],
    },
    {
      id: 'analytics-profile',
      title: 'Laporan & Rekening Toko',
      metric: formatIdr(activeMerchant.revenueIdr),
      summary:
        'Pantau rekap pemasukan harian utuh tanpa potongan komisi serta atur rekening bank dan QRIS toko.',
      highlights: [
        {
          term: 'Rekap Penjualan Harian',
          detail: 'Ringkasan pemasukan tunai dan QRIS per shift yang siap diunduh ke CSV atau PDF.',
        },
        {
          term: 'Hidangan Terlaris',
          detail: 'Lihat urutan menu favorit pelanggan dan pulihkan stok menu untuk shift berikutnya.',
        },
        {
          term: 'Profil & Rekening QRIS',
          detail: 'Atur jam buka, kurir toko, nomor WhatsApp pemilik, serta kode QRIS bank Anda.',
        },
      ],
      actions: [
        { label: 'Laporan Shift', route: '/admin/analytics' },
        {
          label: authenticatedMerchant ? 'Pengaturan Toko' : 'Buat Akun Toko',
          route: authenticatedMerchant ? '/onboarding?mode=edit' : '/onboarding?mode=new',
        },
      ],
    },
  ];

  return (
    <div ref={rootRef} className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      {/* Stage Hero — 12-Column Asymmetric Split with GSAP Parallax Dining Backdrop */}
      <section
        data-gsap-hero-stage
        aria-labelledby="hero-heading"
        className="relative overflow-hidden rounded-3xl border border-sky-200/90 bg-cloud px-6 py-10 shadow-sm sm:px-10 sm:py-14 lg:p-12"
      >
        {/* Ambient Lifestyle Visual — Smartphone & Gourmet Plate seamless background */}
        <div className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden">
          <img
            data-gsap-hero-bg
            src="/hero-bg.webp"
            alt="Sajian kuliner di atas piring dan smartphone untuk pesan menu digital"
            width={1376}
            height={768}
            fetchPriority="high"
            className="h-full w-full object-cover object-right will-change-transform lg:object-[82%_center]"
          />
          {/* Seamless scrim: pure cloud white ground for left text, smoothly revealing the physical dining scene on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-cloud via-cloud/90 to-transparent lg:from-cloud lg:via-cloud/80 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-cloud/70 via-transparent to-transparent lg:hidden" />
        </div>

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline, Subhead, CTA Buttons, and 2-Sided Quick Show */}
          <div className="min-w-0 lg:col-span-7">
            <h1 data-gsap-hero id="hero-heading" className="apple-display text-ink-primary">
              Pesanan meja langsung masuk ke dapur.
            </h1>

            <p data-gsap-hero className="hig-body mt-5 max-w-[48ch] text-ink-secondary">
              Tanpa potongan komisi. Tamu pesan dan bayar QRIS langsung dari browser.
            </p>

            <div data-gsap-hero className="mt-8 flex flex-wrap items-center gap-3">
              {authenticatedMerchant ? (
                <>
                  <Button
                    asChild
                    size="lg"
                    variant="scarlet"
                    className="min-h-[48px] rounded-full px-6 py-3 text-base font-semibold shadow-sm"
                  >
                    <Link
                      href="/cashier/orders"
                      onPointerDown={() => triggerCausalHaptic(8)}
                    >
                      Buka Kasir &amp; Dapur
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="min-h-[48px] rounded-full border-sky-300 bg-cloud px-5 py-3 text-base font-semibold text-ink-primary shadow-sm hover:bg-sky-50"
                  >
                    <Link
                      href={`/${authenticatedMerchant.slug}?table=Demo`}
                      onPointerDown={() => triggerCausalHaptic(6)}
                    >
                      Lihat Menu Tamu
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="min-h-[48px] rounded-full border-sky-300 bg-cloud px-5 py-3 text-base font-semibold text-ink-primary shadow-sm hover:bg-sky-50"
                  >
                    <Link
                      href="/onboarding?mode=edit"
                      onPointerDown={() => triggerCausalHaptic(6)}
                    >
                      Atur Profil Toko
                    </Link>
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    asChild
                    size="lg"
                    variant="scarlet"
                    className="min-h-[48px] rounded-full px-6 py-3 text-base font-semibold shadow-sm"
                  >
                    <Link
                      href="/onboarding?mode=new"
                      onPointerDown={() => triggerCausalHaptic(8)}
                    >
                      Daftarkan Restoran Baru
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="min-h-[48px] gap-2 rounded-full border-sky-300 bg-cloud px-5 py-3 text-base font-semibold text-ink-primary shadow-sm hover:bg-sky-50"
                  >
                    <Link
                      href="/login"
                      onPointerDown={() => triggerCausalHaptic(6)}
                    >
                      <SignIn aria-hidden="true" weight="bold" className="h-4 w-4 text-ink-secondary" />
                      <span>Masuk Pemilik Resto</span>
                    </Link>
                  </Button>
                </>
              )}
            </div>

            {/* Quick Show 2 Sisi — Integrated directly into the action flow */}
            {!authenticatedMerchant && (
              <div
                data-gsap-hero
                id="quick-show"
                className="mt-8 rounded-2xl border border-sky-200/90 bg-cloud/95 p-5 shadow-sm backdrop-blur-sm sm:p-6"
              >
                <div className="flex items-center justify-between gap-3 border-b border-sky-100 pb-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-ink-secondary">Simulasi langsung 2 sisi</p>
                    <p className="mt-0.5 truncate text-base font-bold text-ink-primary">{demoMerchant.name}</p>
                  </div>
                  <Badge variant="skySubtle" className="shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold">
                    Toko Contoh
                  </Badge>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Link
                    href={`/${demoMerchant.slug}?table=Demo`}
                    onPointerDown={() => triggerCausalHaptic(6)}
                    className="apple-interactive flex items-center justify-between gap-3 whitespace-nowrap rounded-xl bg-sky-600 px-4 py-3 text-xs font-semibold text-cloud shadow-sm hover:bg-sky-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 motion-safe:transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <User aria-hidden="true" weight="bold" className="h-4 w-4" />
                      <span>Sisi Pelanggan</span>
                    </span>
                    <span className="rounded bg-sky-700/60 px-1.5 py-0.5 text-[10px] font-medium text-sky-100">Pesan Menu</span>
                  </Link>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleSwitchScope(demoMerchant.slug, '/cashier/orders')}
                    onPointerDown={() => triggerCausalHaptic(6)}
                    className="apple-interactive flex items-center justify-between gap-3 whitespace-nowrap rounded-xl border border-sky-300 bg-cloud px-4 py-3 text-xs font-semibold text-ink-primary shadow-sm hover:bg-sky-50 active:scale-[0.98] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 motion-safe:transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <CookingPot aria-hidden="true" weight="bold" className="h-4 w-4 text-scarlet-600" />
                      <span>Sisi Pemilik</span>
                    </span>
                    <span className="rounded bg-sky-50 px-1.5 py-0.5 text-[10px] font-medium text-ink-secondary">Kasir</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Open dining visual with contextual annotation or Active Store Pass */}
          <div className="min-w-0 lg:col-span-5">
            {authenticatedMerchant ? (
              <div
                data-gsap-hero
                className="overflow-hidden rounded-2xl border border-sky-200 bg-cloud/95 shadow-sm backdrop-blur-sm"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4 border-b border-sky-100 pb-4">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-ink-secondary">
                        {activeMerchant.isDemo ? 'Menampilkan Toko Contoh' : 'Toko Terhubung'}
                      </p>
                      <h2 className="mt-0.5 truncate text-xl font-bold text-ink-primary">
                        {activeMerchant.name}
                      </h2>
                    </div>
                    <span
                      className={`shrink-0 inline-flex items-center rounded-lg px-3 py-1 text-xs font-semibold ${
                        activeMerchant.isStoreOpen
                          ? 'bg-sky-50 text-signal-green'
                          : 'bg-scarlet-50 text-scarlet-600'
                      }`}
                    >
                      {activeMerchant.isStoreOpen ? 'Buka' : 'Tutup'}
                    </span>
                  </div>

                  <dl className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-ink-secondary">Tautan QR meja</dt>
                      <dd className="mt-0.5 truncate font-mono font-semibold text-sky-700">
                        {displayHost}/{activeMerchant.slug}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-secondary">Rekening penerima</dt>
                      <dd className="mt-0.5 truncate font-semibold text-ink-primary">
                        {activeMerchant.bankName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-secondary">Kabar WhatsApp</dt>
                      <dd className="mt-0.5 font-semibold text-ink-primary">
                        {whatsappReady ? 'Aktif otomatis' : 'Tercatat di sistem'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-secondary">Antrean dapur</dt>
                      <dd className="mt-0.5 font-bold tabular-nums text-ink-primary">
                        {activeMerchant.activeTicketCount} pesanan aktif
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-sky-100 pt-4 text-sm">
                    {activeMerchant.isDemo ? (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleSwitchScope(authenticatedMerchant.slug)}
                        className="font-semibold text-sky-700 underline-offset-4 hover:underline disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                      >
                        Kembali ke {authenticatedMerchant.name}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleSwitchScope(demoMerchant.slug)}
                        className="font-medium text-ink-secondary underline-offset-4 hover:text-ink-primary hover:underline disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                      >
                        Buka simulasi contoh
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleLogout}
                      className="inline-flex items-center gap-1.5 font-semibold text-scarlet-600 underline-offset-4 hover:underline disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet-600"
                    >
                      <SignOut aria-hidden="true" weight="regular" className="h-4 w-4" />
                      <span>Keluar</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Right column left completely unobstructed to showcase the smartphone and plated dining visual */
              <div aria-hidden="true" className="hidden lg:block min-h-[420px]" />
            )}
          </div>
        </div>
      </section>

      {/* Alur Pesan Langsung — 3-Column Hairline Flow with GSAP ScrollTrigger */}
      <section
        data-gsap-flow
        aria-labelledby="alur-langsung-heading"
        className="mt-14 border-t border-sky-200 pt-12"
      >
        <h2 id="alur-langsung-heading" className="sr-only">
          Alur pemesanan meja langsung
        </h2>
        <ol className="grid grid-cols-1 divide-y divide-sky-200 md:grid-cols-3 md:divide-x md:divide-y-0">
          {DIRECT_FLOW_STEPS.map((item, idx) => (
            <li
              key={item.num}
              data-gsap-flow-item
              className={
                idx === 0
                  ? 'py-5 md:py-0 md:pr-8'
                  : idx === 1
                  ? 'py-5 md:px-8 md:py-0'
                  : 'py-5 md:py-0 md:pl-8'
              }
            >
              <span className="font-mono text-sm font-semibold tabular-nums text-scarlet-600">
                {item.num}
              </span>
              <h3 className="mt-2 text-lg font-bold text-ink-primary">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Ruang Kerja Restoran — Asymmetric 4+8 Split with Hairline Disclosure Rows & Skiper40 Links */}
      <section
        data-gsap-modules
        aria-labelledby="modul-pengelolaan-heading"
        className="mt-16 grid grid-cols-1 gap-8 border-t border-sky-200 pt-14 lg:grid-cols-12 lg:gap-12"
      >
        <div data-gsap-module-intro className="lg:col-span-4">
          <h2 id="modul-pengelolaan-heading" className="hig-title-2 text-ink-primary">
            Tiga ruang kerja utama.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Pilih bagian yang ingin dibuka. Semua terhubung dari meja tamu hingga laporan kasir.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-sky-200 rounded-2xl border border-sky-200 bg-cloud">
            {coreModuleGroups.map((group) => (
              <details key={group.id} data-gsap-row className="group">
                <summary
                  onPointerDown={() => triggerCausalHaptic(5)}
                  className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 select-none hover:bg-sky-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-600 [&::-webkit-details-marker]:hidden"
                >
                  <span className="text-xl font-bold text-ink-primary">
                    {group.title}
                  </span>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="rounded-lg bg-sky-50 px-3 py-1 text-sm font-medium tabular-nums text-ink-secondary">
                      {group.metric}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-ink-primary motion-safe:transition-transform duration-200 motion-reduce:transition-none group-open:rotate-180 group-open:bg-scarlet-50 group-open:text-scarlet-600">
                      <CaretDown aria-hidden="true" weight="bold" className="h-4 w-4" />
                    </span>
                  </div>
                </summary>

                <div className="border-t border-sky-100 px-6 pb-6 pt-5">
                  <p className="max-w-[62ch] text-base leading-relaxed text-ink-secondary">
                    {group.summary}
                  </p>

                  <dl className="mt-5 grid grid-cols-1 gap-5 border-t border-sky-100 pt-5 sm:grid-cols-3">
                    {group.highlights.map((item) => (
                      <div key={item.term}>
                        <dt className="text-sm font-semibold text-ink-primary">{item.term}</dt>
                        <dd className="mt-1 text-sm leading-relaxed text-ink-secondary">
                          {item.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-sky-100 pt-4">
                    {group.actions.map((act, idx) =>
                      idx === 0 ? (
                        <Link
                          key={act.route}
                          href={act.route}
                          onPointerDown={() => triggerCausalHaptic(6)}
                          className="apple-interactive inline-flex min-h-[42px] items-center whitespace-nowrap rounded-lg border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-ink-primary hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 motion-safe:transition-colors"
                        >
                          {act.label}
                        </Link>
                      ) : (
                        <Link000
                          key={act.route}
                          href={act.route}
                          onPointerDown={() => triggerCausalHaptic(6)}
                          className="min-h-[42px] px-1 py-2 text-sm font-medium text-sky-700 hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                        >
                          {act.label}
                        </Link000>
                      )
                    )}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Colophon Footer with Skiper40 Kinetic Underline Links */}
      <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-sky-200 py-8 text-sm text-ink-secondary sm:flex-row sm:items-center">
        <p className="font-medium text-ink-primary">
          Saber Culinary · Pesan meja QR dan kasir dapur langsung
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <Link000
            href={`/${demoMerchant.slug}?table=Demo`}
            className="py-1 text-ink-secondary hover:text-ink-primary"
          >
            Menu Contoh
          </Link000>
          <Link000
            href="/cashier/orders"
            className="py-1 text-ink-secondary hover:text-ink-primary"
          >
            Kasir &amp; Dapur
          </Link000>
          <Link000
            href="/onboarding?mode=new"
            className="py-1 text-ink-secondary hover:text-ink-primary"
          >
            Buat Akun Toko
          </Link000>
          <Link000
            href="/login"
            className="py-1 text-ink-secondary hover:text-ink-primary"
          >
            Masuk
          </Link000>
        </div>
      </footer>
    </div>
  );
}
