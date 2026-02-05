'use client';

import React from 'react';
import {
  AppShell,
  AppShellFooter,
  AppShellHeader,
  AppShellMain,
} from '@mantine/core';
import HeaderShellMain from '../header/shell/main';
import FooterShellMain from '../footer/shell/main';
import { APP_SHELL } from '@/data/constants';

export default function App({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      withBorder={false}
      header={{ height: APP_SHELL.HEADER }}
      footer={{ height: APP_SHELL.FOOTER }}
    >
      <AppShellHeader bg={'var(--mantine-color-dark-8)'}>
        <HeaderShellMain />
      </AppShellHeader>

      <AppShellMain>{children}</AppShellMain>

      <AppShellFooter bg={'var(--mantine-color-dark-8)'}>
        <FooterShellMain />
      </AppShellFooter>
    </AppShell>
  );
}
