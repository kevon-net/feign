import React from 'react';
import { Metadata } from 'next';
import LayoutPage from '@repo/components/layout/page';
import { Center, Loader } from '@mantine/core';
import { SECTION_SPACING } from '@repo/constants/sizes';

export const metadata: Metadata = { title: 'Discover' };

export default function Discover() {
  return (
    <LayoutPage>
      <Center py={SECTION_SPACING * 2}>
        <div>{/* <Loader type="dots" /> */}</div>
      </Center>
    </LayoutPage>
  );
}
