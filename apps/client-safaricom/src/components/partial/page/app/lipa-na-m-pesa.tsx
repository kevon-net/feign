'use client';

import React from 'react';
import {
  Box,
  Button,
  Card,
  Grid,
  GridCol,
  Group,
  Stack,
  TabsList,
  TabsPanel,
  TabsTab,
  Text,
} from '@mantine/core';
import ImageDefault from '@repo/components/common/images/default';
import { images } from '@/assets/images';
import NextLink from '@repo/components/common/anchor/next-link';
import { IconQrcode } from '@tabler/icons-react';
import { ICON_SIZE, ICON_STROKE_WIDTH } from '@repo/constants/sizes';
import { Tabs } from '@mantine/core';
import {
  IconPhoto,
  IconMessageCircle,
  IconSettings,
} from '@tabler/icons-react';
import TabLipaNaMpesa from '@/components/common/tabs/lipa-na-m-pesa';

export default function LipaNaMPesa() {
  return (
    <Box>
      <TabLipaNaMpesa />
    </Box>
  );
}
