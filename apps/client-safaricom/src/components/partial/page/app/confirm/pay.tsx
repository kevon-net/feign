'use client';

import {
  ActionIcon,
  Button,
  Card,
  Grid,
  GridCol,
  Group,
  Stack,
  Text,
  ThemeIcon,
} from '@mantine/core';
import {
  ICON_SIZE,
  ICON_STROKE_WIDTH,
  ICON_WRAPPER_SIZE,
} from '@repo/constants/sizes';
import { HourSystem } from '@repo/types/enums';
import { getRegionalDate } from '@repo/utilities/date-time';
import { getUrlParam } from '@repo/utilities/url';
import {
  IconCheck,
  IconCopy,
  IconReceipt,
  IconShare,
  IconStar,
} from '@tabler/icons-react';
import React, { useEffect, useState } from 'react';

export default function Pay() {
  const [balance, setBalance] = useState(false);
  const [dateValue, setDateValue] = useState<any>(null);
  const [paramValues, setParamValues] = useState<any>(null);

  useEffect(() => {
    const urlParams: any = getUrlParam([
      'id',
      'name',
      'till',
      'paybill',
      'phone',
      'account',
      'amount',
    ]);

    setParamValues(urlParams);

    const date = getRegionalDate(new Date(), {
      locale: 'en-GB',
      format: 'numeric',
      hourSystem: HourSystem.TWENTY_FOUR,
    });

    setDateValue(date);
  }, []);

  return (
    <Stack p={'md'}>
      <Card bg={'var(--mantine-color-dark-8)'}>
        <Stack gap={'lg'}>
          <Stack gap={'sm'} align="center" justify="center">
            <Group justify="center">
              <ThemeIcon
                size={ICON_WRAPPER_SIZE * 2}
                variant="outline"
                radius={99}
                color="pri.4"
                style={{ borderWidth: 3 }}
              >
                <IconCheck
                  size={ICON_SIZE * 2.2}
                  stroke={ICON_STROKE_WIDTH * 1}
                />
              </ThemeIcon>
            </Group>

            <Text inherit c={'pri'} fz={'xs'} fw={500}>
              The service request is processed successfully
            </Text>
          </Stack>

          <Stack gap={6}>
            <Group justify="space-between" align="end">
              <Text inherit fz={'xs'}>
                Pay To:
              </Text>

              <Text inherit fz={'sm'} fw={500} ta={'end'}>
                {paramValues?.name || paramValues?.phone}
              </Text>
            </Group>

            {paramValues?.till && (
              <Group justify="space-between" align="end">
                <Text inherit fz={'xs'}>
                  Till No:
                </Text>

                <Text inherit fz={'sm'} fw={500} ta={'end'}>
                  {paramValues?.till}
                </Text>
              </Group>
            )}

            {paramValues?.paybill && (
              <>
                <Group justify="space-between" align="end">
                  <Text inherit fz={'xs'}>
                    Business No:
                  </Text>

                  <Text inherit fz={'sm'} fw={500} ta={'end'}>
                    {paramValues?.paybill}
                  </Text>
                </Group>

                <Group justify="space-between" align="end">
                  <Text inherit fz={'xs'}>
                    Account No:
                  </Text>

                  <Text inherit fz={'sm'} fw={500} ta={'end'}>
                    {paramValues?.account}
                  </Text>
                </Group>
              </>
            )}

            {paramValues?.phone && (
              <Group justify="space-between" align="end">
                <Text inherit fz={'xs'}>
                  Mobile No:
                </Text>

                <Text inherit fz={'sm'} fw={500} ta={'end'}>
                  {paramValues?.phone}
                </Text>
              </Group>
            )}

            <Group justify="space-between" align="end">
              <Text inherit fz={'xs'}>
                Amount:
              </Text>

              <Text inherit fz={'sm'} fw={500} ta={'end'}>
                KSH. {paramValues?.amount}
              </Text>
            </Group>

            <Group justify="space-between" align="end">
              <Text inherit fz={'xs'}>
                Transaction ID:
              </Text>

              <Group justify="end" gap={5}>
                <ActionIcon
                  size={ICON_WRAPPER_SIZE - 2}
                  radius={99}
                  color="pri.4"
                  variant="transparent"
                >
                  <IconCopy
                    size={ICON_SIZE - 2}
                    stroke={ICON_STROKE_WIDTH * 1.5}
                  />
                </ActionIcon>

                <Text inherit fz={'sm'} fw={500} ta={'end'}>
                  {paramValues?.id || 'UDRDJ2805T'}
                </Text>
              </Group>
            </Group>

            <Group justify="space-between" align="end">
              <Text inherit fz={'xs'}>
                Date/Time:
              </Text>

              <Text inherit fz={'sm'} fw={500} ta={'end'}>
                {(dateValue?.date || '').replaceAll('/', '-')} {dateValue?.time}
              </Text>
            </Group>

            {(paramValues?.paybill || paramValues?.till) && (
              <Group justify="space-between" align="end" mt={3}>
                <Text
                  inherit
                  fz={'xs'}
                  c={'pri'}
                  fw={500}
                  onClick={() => setBalance(!balance)}
                  style={{ cursor: 'pointer' }}
                >
                  Show Balance
                </Text>

                {/* {balance && <Text inherit fz={'sm'} fw={500} ta={'end'}></Text>} */}
              </Group>
            )}
          </Stack>

          <Group mt={'sm'}>
            <Button
              radius={'xl'}
              tt={'uppercase'}
              c={'var(--mantine-color-body)'}
              fullWidth
              size="sm"
              fz={'xs'}
              color="pri.5"
              lts={1}
              fw={500}
            >
              Done
            </Button>
          </Group>
        </Stack>
      </Card>

      <Group justify="center" wrap="nowrap" gap={'xl'}>
        <Stack align="center" ta={'center'} gap={'xs'}>
          <ActionIcon
            size={ICON_WRAPPER_SIZE * 2}
            radius={99}
            color="dark.6"
            c={'dark.1'}
          >
            <IconStar
              size={ICON_SIZE * 1.25}
              stroke={ICON_STROKE_WIDTH * 1.5}
            />
          </ActionIcon>

          <Text inherit fz={'xs'} fw={500} c={'dimmed'} lh={1.25}>
            Add to
            <br />
            Favourites
          </Text>
        </Stack>

        <Stack align="center" ta={'center'} gap={'xs'}>
          <ActionIcon
            size={ICON_WRAPPER_SIZE * 2}
            radius={99}
            color="dark.6"
            c={'dark.1'}
          >
            <IconReceipt size={ICON_SIZE * 1.5} stroke={ICON_STROKE_WIDTH} />
          </ActionIcon>

          <Text inherit fz={'xs'} fw={500} c={'dimmed'} lh={1.25}>
            Download
            <br />
            Receipt
          </Text>
        </Stack>

        <Stack align="center" ta={'center'} gap={'xs'}>
          <ActionIcon
            size={ICON_WRAPPER_SIZE * 2}
            radius={99}
            color="dark.6"
            c={'dark.1'}
          >
            <IconShare
              size={ICON_SIZE * 1.25}
              stroke={ICON_STROKE_WIDTH * 1.25}
            />
          </ActionIcon>

          <Text inherit fz={'xs'} fw={500} c={'dimmed'} lh={1.25}>
            Share
            <br />
            Details
          </Text>
        </Stack>
      </Group>
    </Stack>
  );
}
