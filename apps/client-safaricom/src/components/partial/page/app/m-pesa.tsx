'use client';

import React from 'react';
import { Button, Card, Grid, GridCol, Group, Stack, Text } from '@mantine/core';
import ImageDefault from '@repo/components/common/images/default';
import { images } from '@/assets/images';
import NextLink from '@repo/components/common/anchor/next-link';
import { IconQrcode } from '@tabler/icons-react';
import { ICON_SIZE, ICON_STROKE_WIDTH } from '@repo/constants/sizes';

export default function MPesa() {
  return (
    <Stack px={'md'} py={'md'}>
      <Group grow>
        <Button
          fullWidth
          radius={'xl'}
          color="dark.8"
          size="md"
          fz={'sm'}
          c={'pri'}
          fw={500}
        >
          Show Balance
        </Button>
      </Group>

      <Grid gutter={'xs'}>
        {mpesaLinks.map((ml, i) => (
          <GridCol key={i} span={4}>
            <NextLink href={ml.link} underline="never">
              <Card bg={'var(--mantine-color-dark-8)'} h={'100%'}>
                <Stack align="center" ta={'center'} justify="center" h={'100%'}>
                  <ImageDefault
                    src={ml.image}
                    alt={ml.label}
                    height={26}
                    width={'100%'}
                    fit="contain"
                  />

                  <Text component="span" inherit fz={'sm'} fw={500} maw={'85%'}>
                    {ml.label}
                  </Text>
                </Stack>
              </Card>
            </NextLink>
          </GridCol>
        ))}
      </Grid>

      <Group>
        <Button
          fullWidth
          radius={'xl'}
          color="dark.8"
          size="md"
          fz={'sm'}
          c={'pri'}
          tt={'uppercase'}
          fw={500}
        >
          <Group gap={'xs'} wrap="nowrap">
            <ImageDefault
              src={images.icons.app.mpesa.red}
              alt={'statements'}
              height={28}
              width={28}
              fit="contain"
            />

            <span>M-Pesa Statement</span>
          </Group>
        </Button>
      </Group>

      <Group>
        <Button
          fullWidth
          radius={'xl'}
          color="#e81e40"
          size="md"
          fz={'sm'}
          c={'var(--mantine-color-body)'}
          tt={'uppercase'}
          fw={500}
        >
          <Group gap={'xs'} wrap="nowrap">
            <IconQrcode size={ICON_SIZE} stroke={ICON_STROKE_WIDTH} />

            <span>Scan QR</span>
          </Group>
        </Button>
      </Group>
    </Stack>
  );
}

const mpesaLinks = [
  {
    image: images.icons.app.mpesaIcons.send,
    link: '/app/m-pesa/send-money',
    label: 'Send Money',
  },
  {
    image: images.icons.app.mpesaIcons.withdraw,
    link: '/app/m-pesa/withdraw-cash',
    label: 'Withdraw Cash',
  },
  {
    image: images.icons.app.mpesaIcons.airtime,
    link: '/app/m-pesa/buy-airtime',
    label: 'Buy Airtime',
  },
  {
    image: images.icons.app.mpesaIcons.lipa,
    link: '/app/m-pesa/lipa-na-m-pesa',
    label: 'Lipa na M-PESA',
  },
  {
    image: images.icons.app.mpesaIcons.bill,
    link: '/app/m-pesa/bill-manager',
    label: 'Bill Manager',
  },
  {
    image: images.icons.app.mpesaIcons.loans,
    link: '/app/m-pesa/loans-and-savings',
    label: 'Loans & Savings',
  },
  {
    image: images.icons.app.mpesaIcons.fuliza,
    link: '/app/m-pesa/fuliza-m-pesa',
    label: 'Fuliza M-PESA',
  },
  {
    image: images.icons.app.mpesaIcons.global,
    link: '/app/m-pesa/m-pesa-global',
    label: 'M-PESA Global',
  },
  {
    image: images.icons.app.mpesaIcons.account,
    link: '/app/account',
    label: 'Account',
  },
];
