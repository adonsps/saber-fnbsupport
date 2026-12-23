'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { formatIdr } from '@/lib/utils';
import { triggerCausalHaptic } from '@/lib/apple-motion';

export function CommissionSavingsCalculator() {
  const [dailyOrders, setDailyOrders] = useState(40);
  const [avgTicketIdr, setAvgTicketIdr] = useState(55000);

  const monthlyRevenue = dailyOrders * avgTicketIdr * 30;
  const thirdPartyCutMonthly = Math.round(monthlyRevenue * 0.2);
  const yearlySavings = thirdPartyCutMonthly * 12;

  return (
    <section
      data-gsap-calculator
      aria-labelledby="calculator-heading"
      className="mt-16 grid grid-cols-1 gap-8 border-t border-sky-200 pt-14 lg:grid-cols-12 lg:gap-12"
    >
      {/* Left Intro & Sliders */}
      <div className="lg:col-span-6">
        <h2 id="calculator-heading" className="hig-title-2 text-ink-primary">
          Hitung margin yang tetap jadi milik Anda.
        </h2>
        <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-ink-secondary">
          Bandingkan hasil penjualan langsung tanpa potongan komisi dengan potongan rata-rata 20% pada aplikasi pihak ketiga.
        </p>

        <div className="mt-8 space-y-6">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="calc-orders" className="text-sm font-semibold text-ink-primary">
                Rata-rata pesanan per hari
              </label>
              <span className="font-mono text-base font-bold tabular-nums text-sky-700">
                {dailyOrders} pesanan
              </span>
            </div>
            <input
              id="calc-orders"
              type="range"
              min={10}
              max={200}
              step={5}
              value={dailyOrders}
              onChange={(e) => setDailyOrders(Number(e.target.value))}
              className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-full bg-sky-200 accent-scarlet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
            />
            <div className="mt-1.5 flex justify-between text-xs tabular-nums text-ink-muted">
              <span>10 / hari</span>
              <span>200 / hari</span>
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="calc-ticket" className="text-sm font-semibold text-ink-primary">
                Rata-rata nilai per pesanan
              </label>
              <span className="font-mono text-base font-bold tabular-nums text-sky-700">
                {formatIdr(avgTicketIdr)}
              </span>
            </div>
            <input
              id="calc-ticket"
              type="range"
              min={25000}
              max={150000}
              step={5000}
              value={avgTicketIdr}
              onChange={(e) => setAvgTicketIdr(Number(e.target.value))}
              className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-full bg-sky-200 accent-scarlet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
            />
            <div className="mt-1.5 flex justify-between text-xs tabular-nums text-ink-muted">
              <span>Rp 25.000</span>
              <span>Rp 150.000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Result Summary — Single Clean Containment Surface */}
      <div className="lg:col-span-6">
        <div className="flex h-full flex-col justify-between rounded-3xl border border-sky-200 bg-cloud p-6 shadow-sm sm:p-8">
          <div>
            <p className="text-sm font-medium text-ink-secondary">
              Estimasi margin yang terselamatkan per bulan
            </p>
            <p className="mt-2 font-mono text-3xl font-bold tracking-tight tabular-nums text-scarlet-600 sm:text-4xl">
              {formatIdr(thirdPartyCutMonthly)}
            </p>
            <p className="mt-1.5 text-sm text-ink-secondary tabular-nums">
              Atau sekitar <strong className="font-semibold text-ink-primary">{formatIdr(yearlySavings)}</strong> per tahun tetap di rekening restoran.
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-sky-100 pt-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-ink-secondary">
                  Estimasi omzet bulanan (30 hari)
                </dt>
                <dd className="mt-1 font-mono text-base font-bold tabular-nums text-ink-primary">
                  {formatIdr(monthlyRevenue)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-ink-secondary">
                  Komisi transaksi Saber Culinary
                </dt>
                <dd className="mt-1 font-mono text-base font-bold tabular-nums text-signal-green">
                  0% (Rp 0)
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-7 border-t border-sky-100 pt-5">
            <Button
              asChild
              size="lg"
              variant="scarlet"
              className="min-h-[48px] w-full rounded-full text-sm font-semibold shadow-sm sm:w-auto sm:px-7"
            >
              <Link
                href="/onboarding?mode=new"
                onPointerDown={() => triggerCausalHaptic(8)}
              >
                Daftarkan Restoran Baru
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
