'use client';

import { CreditManagementHeader } from './CreditManagementHeader';
import { CreditBalanceLoadingState, CreditLedgerLoadingState } from './CreditManagementStates';

const noop = () => {};

export const CreditManagementPageSkeleton = () => (
  <div className="flex min-h-0 flex-1 flex-col bg-cool-50">
    <CreditManagementHeader isMenuDisabled onMenuClick={noop} />

    <div className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="bg-cool-50 px-[22px] pt-4 pb-3.5">
        <CreditBalanceLoadingState />
      </div>

      <section className="bg-cool-50">
        <div className="px-[22px] pt-[18px] pb-2.5">
          <h2 className="px-0.5 text-base font-semibold tracking-[-0.02em] text-cool-900">
            전체 내역
          </h2>
        </div>

        <div className="px-[22px] pb-8">
          <CreditLedgerLoadingState />
        </div>
      </section>
    </div>
  </div>
);
