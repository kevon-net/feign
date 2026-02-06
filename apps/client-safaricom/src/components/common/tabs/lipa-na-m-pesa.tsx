'use client';

import {
  ActionIcon,
  Button,
  Center,
  Group,
  NumberInput,
  Select,
  Stack,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Text,
  TextInput,
  ThemeIcon,
} from '@mantine/core';
import classes from './lipa-na-m-pesa.module.scss';
import { IconChevronDown, IconSearch, IconStar } from '@tabler/icons-react';
import {
  ICON_SIZE,
  ICON_STROKE_WIDTH,
  ICON_WRAPPER_SIZE,
} from '@repo/constants/sizes';
import { useForm } from '@mantine/form';
import ModalConfirmPochi from '../modal/confirm/pochi';
import { useStoreRecipient } from '@repo/libraries/zustand/stores/recipient';
import { useEffect, useState } from 'react';

export default function LipaNaMpesa() {
  return (
    <Tabs
      defaultValue="buy"
      styles={{
        tab: { padding: 'var(--mantine-spacing-md)', borderRadius: 0 },
        tabLabel: { textTransform: 'uppercase' },
      }}
      classNames={classes}
    >
      <TabsList grow justify="center">
        <TabsTab value="buy">
          <Text component="span" inherit fz={'xs'}>
            Buy Goods
          </Text>
        </TabsTab>

        <TabsTab value="paybill">
          <Text component="span" inherit fz={'xs'}>
            Paybill
          </Text>
        </TabsTab>

        <TabsTab value="pochi">
          <Text component="span" inherit fz={'xs'}>
            Pochi La
            <br /> Biashara
          </Text>
        </TabsTab>
      </TabsList>

      <TabsPanel value="buy">
        <PanelBuy />
      </TabsPanel>

      <TabsPanel value="paybill">
        <PanelPaybill />
      </TabsPanel>

      <TabsPanel value="pochi">
        <PanelPochi />
      </TabsPanel>
    </Tabs>
  );
}

function FavouriteNumbers({ props }: { props?: { title?: string } }) {
  return (
    <Stack align="start">
      <Text c={'dimmed'} fz={'xs'}>
        {props?.title || 'Favourite numbers'}
      </Text>

      <Stack gap={5} align="center" ta={'center'}>
        <ThemeIcon
          size={ICON_WRAPPER_SIZE * 2.2}
          variant="light"
          c={'pri'}
          radius={99}
        >
          <IconStar size={ICON_SIZE * 1.5} stroke={ICON_STROKE_WIDTH * 1.25} />
        </ThemeIcon>

        <Text inherit c={'pri.5'} fz={'xs'}>
          Add new
        </Text>
      </Stack>
    </Stack>
  );
}

function PanelBuy() {
  return (
    <Stack p={'md'}>
      <FavouriteNumbers />

      <Stack>
        <TextInput
          aria-label="Till Number"
          placeholder="Till Number"
          size="lg"
          styles={{
            input: {
              backgroundColor: 'var(--mantine-color-body)',
              borderWidth: 2,
              fontSize: 'var(--mantine-font-size-xs)',
              fontWeight: 500,
            },
          }}
          rightSection={
            <Center c={'var(--mantine-color-white)'}>
              <IconSearch size={ICON_SIZE} stroke={ICON_STROKE_WIDTH * 1.5} />
            </Center>
          }
        />
        <NumberInput
          aria-label="Amount"
          placeholder="Amount"
          size="lg"
          styles={{
            input: {
              backgroundColor: 'var(--mantine-color-body)',
              borderWidth: 2,
              fontSize: 'var(--mantine-font-size-xs)',
              fontWeight: 500,
            },
          }}
          rightSection={
            <Center pr={'md'}>
              <IconChevronDown
                size={ICON_SIZE}
                stroke={ICON_STROKE_WIDTH * 1.5}
              />
            </Center>
          }
        />
      </Stack>

      <Group>
        <Button
          fullWidth
          radius={'xl'}
          color="dark.2"
          c={'var(--mantine-color-body)'}
          tt={'uppercase'}
          lts={1}
          size="sm"
          fz={'xs'}
          fw={500}
        >
          Continue
        </Button>
      </Group>
    </Stack>
  );
}

function PanelPaybill() {
  return (
    <Stack p={'md'}>
      <FavouriteNumbers />

      <Stack>
        <TextInput
          aria-label="PayBill Number"
          placeholder="PayBill Number"
          size="lg"
          styles={{
            input: {
              backgroundColor: 'var(--mantine-color-body)',
              borderWidth: 2,
              fontSize: 'var(--mantine-font-size-xs)',
              fontWeight: 500,
            },
          }}
          rightSection={
            <Center c={'var(--mantine-color-white)'}>
              <IconSearch size={ICON_SIZE} stroke={ICON_STROKE_WIDTH * 1.5} />
            </Center>
          }
        />

        <Stack gap={5}>
          <NumberInput
            aria-label="Account Number"
            placeholder="Account Number"
            size="lg"
            styles={{
              input: {
                backgroundColor: 'var(--mantine-color-body)',
                borderWidth: 2,
                fontSize: 'var(--mantine-font-size-xs)',
                fontWeight: 500,
              },
            }}
            rightSection={<></>}
          />

          <Group justify="end" px={'md'}>
            <Text component="span" inherit c={'dimmed'} ta={'end'} fz={'xs'}>
              0/20
            </Text>
          </Group>
        </Stack>

        <NumberInput
          aria-label="Amount"
          placeholder="Amount"
          size="lg"
          styles={{
            input: {
              backgroundColor: 'var(--mantine-color-body)',
              borderWidth: 2,
              fontSize: 'var(--mantine-font-size-xs)',
              fontWeight: 500,
            },
          }}
          rightSection={
            <Center pr={'md'}>
              <IconChevronDown
                size={ICON_SIZE}
                stroke={ICON_STROKE_WIDTH * 1.5}
              />
            </Center>
          }
        />
      </Stack>

      <Group>
        <Button
          fullWidth
          radius={'xl'}
          color="dark.2"
          c={'var(--mantine-color-body)'}
          tt={'uppercase'}
          lts={1}
          size="sm"
          fz={'xs'}
          fw={500}
        >
          Continue
        </Button>
      </Group>
    </Stack>
  );
}

function PanelPochi() {
  const [existing, setExisting] = useState(false);

  const form = useForm({
    // mode: 'uncontrolled',
    initialValues: {
      name: '',
      existingPhone: '',
      phone: '',
      amount: '',
    },
  });

  const valid =
    form.values.phone.length == 10 && Number(form.values.amount) > 0;

  const { recipients } = useStoreRecipient();

  useEffect(() => {
    if (recipients === undefined) return;
    if (recipients === null) return;
    if (!recipients.length) return;

    if (form.values.phone.length == 10) {
      const recipient = recipients.find((ri) => ri.phone == form.values.phone);

      if (!recipient) return;

      form.setValues({
        ...form.values,
        name: recipient.name,
        existingPhone: form.values.phone,
      });
    } else {
      form.setValues({
        ...form.values,
        name: '',
        existingPhone: '',
      });
    }
  }, [recipients, form.values.phone]);

  useEffect(() => {
    if (recipients === undefined) return;
    if (recipients === null) return;
    if (!recipients.length) return;
    if (!form.values.existingPhone) return;

    if (form.isTouched()) {
      form.setFieldValue('phone', form.values.existingPhone);
    }
  }, [recipients, form.values.existingPhone]);

  return (
    <Stack p={'md'}>
      <FavouriteNumbers props={{ title: 'Favourite Pochi La Biashara' }} />

      <Stack gap={'xs'}>
        <Text c={'dimmed'} fz={'xs'}>
          Pochi Details
        </Text>

        {existing && (
          <Select
            aria-label="Existing Phone Number"
            placeholder="Existing Phone Number"
            // type="number"
            inputMode="numeric"
            size="lg"
            styles={{
              input: {
                backgroundColor: 'var(--mantine-color-body)',
                borderWidth: 2,
                fontSize: 'var(--mantine-font-size-xs)',
                fontWeight: 500,
              },
              dropdown: { padding: 0 },
              option: {
                padding: '7.5px var(--mantine-font-size-xs)',
                fontSize: 'var(--mantine-font-size-sm)',
              },
            }}
            data={[
              { label: 'Existing Phone Number', value: '' },
              ...(recipients || []).map((ri) => {
                return { label: `${ri.phone} (${ri.name})`, value: ri.phone };
              }),
            ]}
            searchable
            checkIconPosition="right"
            allowDeselect={false}
            limit={5}
            {...form.getInputProps('existingPhone')}
          />
        )}

        <TextInput
          aria-label="Phone Number"
          placeholder="Phone Number"
          type="number"
          size="lg"
          styles={{
            input: {
              backgroundColor: 'var(--mantine-color-body)',
              borderWidth: 2,
              fontSize: 'var(--mantine-font-size-xs)',
              fontWeight: 500,
            },
          }}
          rightSection={
            <Center c={'var(--mantine-color-white)'}>
              <ActionIcon
                size={ICON_SIZE + 4}
                variant="transparent"
                onClick={() => setExisting(!existing)}
              >
                <IconSearch size={ICON_SIZE} stroke={ICON_STROKE_WIDTH * 1.5} />
              </ActionIcon>
            </Center>
          }
          {...form.getInputProps('phone')}
        />
      </Stack>

      <NumberInput
        aria-label="Amount"
        placeholder="Amount"
        size="lg"
        styles={{
          input: {
            backgroundColor: 'var(--mantine-color-body)',
            borderWidth: 2,
            fontSize: 'var(--mantine-font-size-xs)',
            fontWeight: 500,
          },
        }}
        rightSection={
          <Center pr={'md'}>
            <IconChevronDown
              size={ICON_SIZE}
              stroke={ICON_STROKE_WIDTH * 1.5}
            />
          </Center>
        }
        {...form.getInputProps('amount')}
        defaultValue={''}
      />

      <Group>
        <ModalConfirmPochi props={{ form, disabled: !valid }}>
          <Button
            fullWidth
            radius={'xl'}
            color={valid ? 'pri' : 'dark.2'}
            c={'var(--mantine-color-body)'}
            tt={'uppercase'}
            lts={1}
            size="sm"
            fz={'xs'}
            fw={500}
          >
            Continue
          </Button>
        </ModalConfirmPochi>
      </Group>
    </Stack>
  );
}
