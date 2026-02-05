import React from 'react';
import { Metadata } from 'next';
import LayoutPage from '@repo/components/layout/page';
import PartialPageAppConfirmPochi from '@/components/partial/page/app/confirm/pochi';

export const metadata: Metadata = { title: 'Confirmed' };

export default function Confirmed() {
  return (
    <LayoutPage>
      <PartialPageAppConfirmPochi />
    </LayoutPage>
  );
}
