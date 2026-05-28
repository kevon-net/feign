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
import ModalConfirmPay from '../modal/confirm/pay';
import { useStoreRecipient } from '@repo/libraries/zustand/stores/recipient';
import { useEffect, useState } from 'react';
import { PayType, useFormPay } from '@/hooks/form/pay';
import { RecipientGet } from '@repo/types/models/recipient';
import { sortArray } from '@repo/utilities/array';
import { Order } from '@repo/types/enums';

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
        {props?.title || 'Favourite Numbers'}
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
  const [search, setSearch] = useState(false);

  const { form } = useFormPay();

  const valid = form.values.till.length >= 4 && Number(form.values.amount) > 0;

  const { recipients } = useStoreRecipient();
  const [tillRecipients, setTillRecipients] = useState<RecipientGet[]>([]);

  useEffect(() => {
    if (recipients === undefined) return;
    if (recipients === null) return;

    setTillRecipients(recipients.filter((ri) => !!ri.till));
  }, [recipients]);

  useEffect(() => {
    if (recipients === undefined) return;
    if (recipients === null) return;
    if (!tillRecipients.length) return;

    if (form.values.till.length >= 4) {
      const recipient = tillRecipients.find(
        (ri) => ri.till == form.values.till
      );

      if (!recipient) return;

      form.setValues({
        ...form.values,
        name: recipient.name,
        existingTill: form.values.till,
      });
    } else {
      form.setValues({
        ...form.values,
        name: '',
        existingTill: '',
      });
    }
  }, [recipients, form.values.till]);

  useEffect(() => {
    if (recipients === undefined) return;
    if (recipients === null) return;
    if (!tillRecipients.length) return;
    if (!form.values.existingTill) return;

    if (form.isTouched()) {
      form.setFieldValue('till', form.values.existingTill);
      setSearch(false);
    }
  }, [recipients, form.values.existingTill]);

  return (
    <Stack p={'md'}>
      <FavouriteNumbers />

      <Stack>
        {search && (
          <Select
            aria-label="Existing Till Number"
            placeholder="Existing Till Number"
            inputMode="numeric"
            type="number"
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
              ...sortArray(tillRecipients, (i) => i.till, Order.ASCENDING).map(
                (ri) => {
                  return { label: `${ri.till} (${ri.name})`, value: ri.till };
                }
              ),
            ]}
            searchable
            checkIconPosition="right"
            // limit={5}
            maxDropdownHeight={200}
            {...form.getInputProps('existingTill')}
          />
        )}

        <TextInput
          aria-label="Till Number"
          placeholder="Till Number"
          inputMode="numeric"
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
                onClick={() => setSearch(!search)}
                disabled={!tillRecipients.length}
              >
                <IconSearch size={ICON_SIZE} stroke={ICON_STROKE_WIDTH * 1.5} />
              </ActionIcon>
            </Center>
          }
          {...form.getInputProps('till')}
        />

        <TextInput
          aria-label="Amount"
          placeholder="Amount"
          inputMode="numeric"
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
      </Stack>

      <Group>
        <ModalConfirmPay
          props={{ form, disabled: !valid, variant: PayType.TILL }}
        >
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
        </ModalConfirmPay>
      </Group>
    </Stack>
  );
}

function PanelPaybill() {
  const [search, setSearch] = useState(false);

  const { form } = useFormPay();

  const valid =
    form.values.payBill.length > 4 &&
    form.values.accountNo.length &&
    Number(form.values.amount) > 0;

  const { recipients } = useStoreRecipient();
  const [payBillRecipients, setPayBillRecipients] = useState<RecipientGet[]>(
    []
  );

  useEffect(() => {
    if (recipients === undefined) return;
    if (recipients === null) return;

    setPayBillRecipients(recipients.filter((ri) => !!ri.payBill));
  }, [recipients]);

  useEffect(() => {
    if (recipients === undefined) return;
    if (recipients === null) return;
    if (!payBillRecipients.length) return;

    if (form.values.payBill.length > 4) {
      const recipient = payBillRecipients.find(
        (ri) => ri.payBill == form.values.payBill
      );

      if (!recipient) return;

      form.setValues({
        ...form.values,
        name: recipient.name,
        existingPayBill: form.values.payBill,
      });
    } else {
      form.setValues({
        ...form.values,
        name: '',
        existingPayBill: '',
      });
    }
  }, [recipients, form.values.payBill]);

  useEffect(() => {
    if (recipients === undefined) return;
    if (recipients === null) return;
    if (!payBillRecipients.length) return;
    if (!form.values.existingPayBill) return;

    if (form.isTouched()) {
      const existingRecipient = payBillRecipients.find(
        (ri) => ri.payBill == form.values.existingPayBill
      );

      if (!existingRecipient) return;

      form.setValues({
        ...form.values,
        name: existingRecipient.name,
        payBill: existingRecipient.payBill,
        accountNo: existingRecipient.accountNo,
      });

      setSearch(false);
    }
  }, [recipients, form.values.existingPayBill]);

  return (
    <Stack p={'md'}>
      <FavouriteNumbers />

      <Stack>
        {search && (
          <Select
            aria-label="Existing PayBill"
            placeholder="Existing PayBill"
            inputMode="numeric"
            type="number"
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
              ...payBillRecipients.map((ri) => {
                return {
                  label: `${ri.payBill} (${ri.name})`,
                  value: ri.payBill,
                };
              }),
            ]}
            searchable
            checkIconPosition="right"
            limit={5}
            {...form.getInputProps('existingPayBill')}
          />
        )}

        <TextInput
          aria-label="PayBill Number"
          inputMode="numeric"
          type="number"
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
              <ActionIcon
                size={ICON_SIZE + 4}
                variant="transparent"
                onClick={() => setSearch(!search)}
                disabled={!payBillRecipients.length}
              >
                <IconSearch size={ICON_SIZE} stroke={ICON_STROKE_WIDTH * 1.5} />
              </ActionIcon>
            </Center>
          }
          {...form.getInputProps('payBill')}
        />

        <Stack gap={5}>
          <TextInput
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
            maxLength={20}
            {...form.getInputProps('accountNo')}
          />

          <Group justify="end" px={'md'}>
            <Text component="span" inherit c={'dimmed'} ta={'end'} fz={'xs'}>
              {form.values.accountNo.length}/20
            </Text>
          </Group>
        </Stack>

        <TextInput
          aria-label="Amount"
          placeholder="Amount"
          inputMode="numeric"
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
        />
      </Stack>

      <Group>
        <ModalConfirmPay
          props={{ form, disabled: !valid, variant: PayType.PAYBILL }}
        >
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
        </ModalConfirmPay>
      </Group>
    </Stack>
  );
}

function PanelPochi() {
  const [search, setSearch] = useState(false);

  const { form } = useFormPay();

  const valid =
    form.values.phone.length == 10 && Number(form.values.amount) > 0;

  const { recipients } = useStoreRecipient();
  const [pochiRecipients, setPochiRecipients] = useState<RecipientGet[]>([]);

  useEffect(() => {
    if (recipients === undefined) return;
    if (recipients === null) return;

    setPochiRecipients(recipients.filter((ri) => !!ri.phone));
  }, [recipients]);

  useEffect(() => {
    if (recipients === undefined) return;
    if (recipients === null) return;
    if (!pochiRecipients.length) return;

    if (form.values.phone.length == 10) {
      const recipient = pochiRecipients.find(
        (ri) => ri.phone == form.values.phone
      );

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
    if (!pochiRecipients.length) return;
    if (!form.values.existingPhone) return;

    if (form.isTouched()) {
      form.setFieldValue('phone', form.values.existingPhone);
      setSearch(false);
    }
  }, [recipients, form.values.existingPhone]);

  return (
    <Stack p={'md'}>
      <FavouriteNumbers props={{ title: 'Favourite Pochi La Biashara' }} />

      <Stack gap={'xs'}>
        <Text c={'dimmed'} fz={'xs'}>
          Pochi Details
        </Text>

        {search && (
          <Select
            aria-label="Existing Phone Number"
            placeholder="Existing Phone Number"
            inputMode="numeric"
            type="number"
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
              ...sortArray(
                pochiRecipients,
                (i) => i.phone,
                Order.ASCENDING
              ).map((ri) => {
                return { label: `${ri.phone} (${ri.name})`, value: ri.phone };
              }),
            ]}
            searchable
            checkIconPosition="right"
            // limit={5}
            maxDropdownHeight={200}
            {...form.getInputProps('existingPhone')}
          />
        )}

        <TextInput
          aria-label="Phone Number"
          placeholder="Phone Number"
          inputMode="numeric"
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
                onClick={() => setSearch(!search)}
                disabled={!pochiRecipients.length}
              >
                <IconSearch size={ICON_SIZE} stroke={ICON_STROKE_WIDTH * 1.5} />
              </ActionIcon>
            </Center>
          }
          {...form.getInputProps('phone')}
        />
      </Stack>

      <TextInput
        aria-label="Amount"
        placeholder="Amount"
        inputMode="numeric"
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
          <Center>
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
        <ModalConfirmPay
          props={{ form, disabled: !valid, variant: PayType.POCHI }}
        >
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
        </ModalConfirmPay>
      </Group>
    </Stack>
  );
}
