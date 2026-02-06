'use client';

import { Box, Center, Grid, GridCol, Stack, Text } from '@mantine/core';
import NextLink from '@repo/components/common/anchor/next-link';
import React from 'react';
import ImageDefault from '@repo/components/common/images/default';
import { images } from '@/assets/images';
import { APP_NAME, APP_SHELL } from '@/data/constants';
import { usePathname } from 'next/navigation';
import { crumbify } from '@repo/utilities/url';

export default function Main() {
  const pathname = usePathname();

  const lipa = pathname.includes('lipa-na-m-pesa');

  const crumbs = crumbify(pathname);
  const label = crumbs[crumbs.length - 1].label;

  const footerLinks = [
    {
      image:
        label == 'App'
          ? images.icons.app.home.active
          : images.icons.app.home.default,
      link: '/app',
      label: 'Home',
      color: label == 'App' ? 'green' : 'var(--mantine-color-text)',
    },
    {
      image: pathname.includes('/m-pesa')
        ? images.icons.app.mpesa.active
        : images.icons.app.mpesa.default,
      link: '/app/m-pesa',
      label: 'M-PESA',
      color: pathname.includes('/m-pesa')
        ? 'green'
        : 'var(--mantine-color-text)',
    },
    {
      image: '',
      link: '#',
      label: 'CTA',
      color: 'var(--mantine-color-text)',
    },
    {
      image: pathname.includes('/discover')
        ? images.icons.app.discover.active
        : images.icons.app.discover.default,
      link: '/app/discover',
      label: 'Discover',
      color: pathname.includes('/discover')
        ? 'green'
        : 'var(--mantine-color-text)',
    },
    {
      image: pathname.includes('/account')
        ? images.icons.app.account.active
        : images.icons.app.account.default,
      link: '/app/account',
      label: 'Account',
      color: pathname.includes('/account')
        ? 'green'
        : 'var(--mantine-color-text)',
    },
  ];

  return lipa ? null : (
    <>
      <Grid
        bg={'var(--mantine-color-dark-8)'}
        columns={10}
        px={'xs'}
        gutter={0}
      >
        <GridCol span={2}>
          <NextLink href={footerLinks[0].link} underline="never">
            <Stack
              gap={0}
              align="center"
              ta={'center'}
              h={'100%'}
              justify="end"
              pb={7}
            >
              <ImageDefault
                src={footerLinks[0].image}
                alt={footerLinks[0].label}
                height={26}
                width={'100%'}
                fit="contain"
              />

              <Text component="span" inherit fz={'sm'} c={footerLinks[0].color}>
                {footerLinks[0].label}
              </Text>
            </Stack>
          </NextLink>
        </GridCol>

        <GridCol span={2}>
          <NextLink href={footerLinks[1].link} underline="never">
            <Stack
              gap={5}
              align="center"
              ta={'center'}
              h={'100%'}
              justify="end"
              pb={7}
            >
              <ImageDefault
                src={footerLinks[1].image}
                alt={footerLinks[1].label}
                height={16}
                width={'100%'}
                fit="contain"
              />

              <Text component="span" inherit fz={'sm'} c={footerLinks[1].color}>
                {footerLinks[1].label}
              </Text>
            </Stack>
          </NextLink>
        </GridCol>

        <GridCol span={2}>
          <Center pos={'relative'} bottom={16}>
            <Box style={{ borderRadius: 99, overflow: 'hidden' }}>
              <ImageDefault
                src={images.icons.app.logo}
                alt={APP_NAME}
                height={APP_SHELL.FOOTER}
                width={APP_SHELL.FOOTER}
                fit="contain"
              />
            </Box>
          </Center>
        </GridCol>

        <GridCol span={2}>
          <NextLink href={footerLinks[3].link} underline="never">
            <Stack
              gap={0}
              align="center"
              ta={'center'}
              h={'100%'}
              justify="end"
              pb={7}
            >
              <ImageDefault
                src={footerLinks[3].image}
                alt={footerLinks[3].label}
                height={28}
                width={'100%'}
                fit="contain"
              />

              <Text component="span" inherit fz={'sm'} c={footerLinks[3].color}>
                {footerLinks[3].label}
              </Text>
            </Stack>
          </NextLink>
        </GridCol>

        <GridCol span={2}>
          <NextLink href={footerLinks[4].link} underline="never">
            <Stack
              gap={0}
              align="center"
              ta={'center'}
              h={'100%'}
              justify="end"
              pb={7}
            >
              <ImageDefault
                src={footerLinks[4].image}
                alt={footerLinks[4].label}
                height={26}
                width={'100%'}
                fit="contain"
              />

              <Text component="span" inherit fz={'sm'} c={footerLinks[4].color}>
                {footerLinks[4].label}
              </Text>
            </Stack>
          </NextLink>
        </GridCol>
      </Grid>
    </>
  );
}
