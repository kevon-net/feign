import React from 'react';
import { Metadata } from 'next';
import LayoutPage from '@repo/components/layout/page';
import PartialPageAppConfirmPay from '@/components/partial/page/app/confirm/pay';

export const metadata: Metadata = { title: 'Confirmed' };

export default function Confirmed() {
  return (
    <LayoutPage>
      <PartialPageAppConfirmPay />
    </LayoutPage>
  );
}
