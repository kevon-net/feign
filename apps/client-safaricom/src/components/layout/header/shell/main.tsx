'use client';

import { ActionIcon, Grid, GridCol, Group, Title } from '@mantine/core';
import {
  ICON_SIZE,
  ICON_STROKE_WIDTH,
  ICON_WRAPPER_SIZE,
} from '@repo/constants/sizes';
import {
  IconArrowLeft,
  IconBell,
  IconDotsVertical,
  IconSearch,
} from '@tabler/icons-react';
import React from 'react';
import { APP_SHELL } from '@/data/constants';
import { usePathname } from 'next/navigation';
import NextLink from '@repo/components/common/anchor/next-link';

export default function Main() {
  const pathname = usePathname();

  const lipa = pathname.includes('lipa-na-m-pesa');

  return lipa ? (
    <Lipa />
  ) : (
    <Grid gutter={0} px={'md'}>
      <GridCol span={7}>
        <Group justify="end" gap={'xs'} mih={APP_SHELL.HEADER}>
          <Title order={2} fw={500} tt={'uppercase'} fz={'md'}>
            M-Pesa
          </Title>
        </Group>
      </GridCol>

      <GridCol span={5}>
        <Group justify="end" gap={'xs'} mih={APP_SHELL.HEADER}>
          <ActionIcon
            size={ICON_WRAPPER_SIZE}
            variant="transparent"
            color="white"
          >
            <IconSearch size={ICON_SIZE} stroke={2.5} />
          </ActionIcon>
          <ActionIcon
            size={ICON_WRAPPER_SIZE}
            variant="transparent"
            color="white"
          >
            <IconBell size={ICON_SIZE} stroke={2.5} />
          </ActionIcon>
          <ActionIcon
            size={ICON_WRAPPER_SIZE}
            variant="transparent"
            color="white"
          >
            <IconDotsVertical size={ICON_SIZE} stroke={2.5} />
          </ActionIcon>
        </Group>
      </GridCol>
    </Grid>
  );
}

function Lipa() {
  return (
    <Grid gutter={0} px={'md'}>
      <GridCol span={3}>
        <Group mih={APP_SHELL.HEADER}>
          <NextLink href="/app/m-pesa">
            <ActionIcon
              size={ICON_SIZE * 1.5}
              variant="transparent"
              color="var(--mantine-color-text)"
            >
              <IconArrowLeft
                size={ICON_SIZE * 1.5}
                stroke={ICON_STROKE_WIDTH}
              />
            </ActionIcon>
          </NextLink>
        </Group>
      </GridCol>

      <GridCol span={6}>
        <Group mih={APP_SHELL.HEADER} justify="center">
          <Title order={3} fw={500} fz={'md'}>
            Lipa na M-PESA
          </Title>
        </Group>
      </GridCol>

      <GridCol span={3}></GridCol>
    </Grid>
  );
}
