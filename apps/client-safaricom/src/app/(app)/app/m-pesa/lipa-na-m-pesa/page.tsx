import React from 'react';
import { Metadata } from 'next';
import LayoutPage from '@repo/components/layout/page';
import PartialPageLipaNaMpesa from '@/components/partial/page/app/lipa-na-m-pesa';

export const metadata: Metadata = { title: 'Lipa na M-Pesa' };

export default function LipaNaMpesa() {
  return (
    <LayoutPage>
      <PartialPageLipaNaMpesa />
    </LayoutPage>
  );
}
