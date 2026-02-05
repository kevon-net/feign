import React from 'react';
import { Metadata } from 'next';
import LayoutPage from '@repo/components/layout/page';
import PartialPageMPesa from '@/components/partial/page/app/m-pesa';

export const metadata: Metadata = { title: 'M-Pesa' };

export default function MPesa() {
  return (
    <LayoutPage>
      <PartialPageMPesa />
    </LayoutPage>
  );
}
