'use client';

import React, { useEffect, useState } from 'react';
import { useDisclosure } from '@mantine/hooks';
import {
  Button,
  Center,
  Divider,
  Grid,
  GridCol,
  Group,
  Modal,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { useRouter } from 'next/navigation';
import { useRecipientActions } from '@repo/hooks/actions/recipient';
import { useStoreRecipient } from '@repo/libraries/zustand/stores/recipient';
import { FormPay, PayType } from '@/hooks/form/pay';

export default function Pay({
  props,
  children,
}: {
  props: {
    form: FormPay;
    disabled?: boolean;
    variant: PayType;
  };
  children: React.ReactNode;
}) {
  const router = useRouter();

  const [opened, { open, close }] = useDisclosure(false);
  const [loading, setLoading] = useState(true);

  const { recipients } = useStoreRecipient();
  const { recipientCreate } = useRecipientActions();

  useEffect(() => {
    // set timeout to set loading to false
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  });

  const handleSend = () => {
    const formValues = props.form.values;

    let exists: boolean = false;

    switch (props.variant) {
      case PayType.PAYBILL:
        exists = !!recipients?.find((ri) => {
          const paybill = ri.payBill == formValues.payBill.trim();
          const accountNo = ri.accountNo == formValues.accountNo.trim();
          return paybill && accountNo;
        });
        break;

      case PayType.POCHI:
        exists = !!recipients?.find(
          (ri) => ri.phone == formValues.phone.trim()
        );
        break;

      case PayType.TILL:
        exists = !!recipients?.find((ri) => ri.till == formValues.till.trim());
        break;

      default:
        break;
    }

    switch (props.variant) {
      case PayType.PAYBILL:
        if (!exists) {
          recipientCreate({
            name: formValues.name.trim(),
            payBill: formValues.payBill.trim(),
            accountNo: formValues.accountNo.trim(),
          });
        }

        router.push(
          `/app/m-pesa/lipa-na-m-pesa/confirmed?id=${formValues.id}&name=${formValues.name}&paybill=${formValues.payBill}&account=${formValues.accountNo}&amount=${formValues.amount}`
        );
        break;

      case PayType.POCHI:
        if (!exists) {
          recipientCreate({
            name: formValues.name.trim(),
            phone: formValues.phone.trim(),
          });
        }

        router.push(
          `/app/m-pesa/lipa-na-m-pesa/confirmed?id=${formValues.id}&name=${formValues.name}&phone=${formValues.phone}&amount=${formValues.amount}`
        );
        break;

      case PayType.TILL:
        if (!exists) {
          recipientCreate({
            name: formValues.name.trim(),
            till: formValues.till.trim(),
          });
        }

        router.push(
          `/app/m-pesa/lipa-na-m-pesa/confirmed?id=${formValues.id}&name=${formValues.name}&till=${formValues.till}&amount=${formValues.amount}`
        );
        break;

      default:
        break;
    }
  };

  return (
    <>
      <Modal
        opened={opened}
        onClose={close}
        withCloseButton={false}
        centered
        padding={0}
        radius={'md'}
        transitionProps={{ transition: 'fade' }}
      >
        {loading ? (
          <>loading</>
        ) : (
          <Stack
            bg={'var(--mantine-color-dark-6)'}
            py={'md'}
            px={24}
            gap={'xs'}
          >
            <div>
              <Text component="span" inherit c={'pri'} fz={'xs'}>
                {props.form.values.phone ? 'Send Money To:' : 'Pay to:'}
              </Text>

              <TextInput
                aria-label="Id"
                variant="unstyled"
                size="xs"
                styles={{
                  input: {
                    backgroundColor: 'transparent',
                    borderWidth: 0,
                    fontSize: '1rem',
                    fontWeight: 500,
                  },
                }}
                {...props.form.getInputProps('id')}
              />

              <TextInput
                aria-label="Name"
                placeholder={
                  props.form.values.phone ? 'John Maina' : 'Account Name'
                }
                variant="unstyled"
                size="xs"
                styles={{
                  input: {
                    backgroundColor: 'transparent',
                    borderWidth: 0,
                    fontSize: '1.3rem',
                    fontWeight: 500,
                  },
                }}
                {...props.form.getInputProps('name')}
              />
            </div>

            {props.form.values.payBill && (
              <Stack gap={'xs'}>
                <Stack gap={0}>
                  <Text
                    component="span"
                    inherit
                    c={'dimmed'}
                    fz={'xs'}
                    fw={500}
                  >
                    Paybill No:
                  </Text>
                  <Title order={4} fz={'md'} fw={500}>
                    {props.form.values.payBill}
                  </Title>
                </Stack>

                <Stack gap={0}>
                  <Text
                    component="span"
                    inherit
                    c={'dimmed'}
                    fz={'xs'}
                    fw={500}
                  >
                    Account Number:
                  </Text>
                  <Title order={4} fz={'md'} fw={500}>
                    {props.form.values.accountNo}
                  </Title>
                </Stack>
              </Stack>
            )}

            <Divider />

            <Grid gutter={0}>
              <GridCol span={5.75}>
                <Stack gap={0}>
                  <Text
                    component="span"
                    inherit
                    c={'dimmed'}
                    fz={'xs'}
                    fw={500}
                  >
                    Amount:
                  </Text>
                  <Title order={4} fz={'md'} fw={500}>
                    Ksh. {props.form.values.amount}
                  </Title>
                </Stack>
              </GridCol>

              <GridCol span={0.5}>
                <Center h={44.7}>
                  <div>
                    <Divider orientation="vertical" h={32} />
                  </div>
                </Center>
              </GridCol>

              <GridCol span={5.75}>
                <Stack gap={0} justify="end" ta={'end'}>
                  <Text
                    component="span"
                    inherit
                    c={'dimmed'}
                    fz={'xs'}
                    fw={500}
                  >
                    Transaction Cost:
                  </Text>
                  <Title order={4} fz={'md'} fw={500}>
                    Ksh {(0).toFixed(2)}
                  </Title>
                </Stack>
              </GridCol>
            </Grid>

            <Divider />

            <Group grow mt={'xs'}>
              <Button
                radius={'xl'}
                tt={'uppercase'}
                c={'var(--mantine-color-body)'}
                color="dark.2"
                onClick={close}
                size="sm"
                fz={'xs'}
                fw={500}
                data-autofocus
              >
                Cancel
              </Button>

              <Button
                radius={'xl'}
                tt={'uppercase'}
                c={'var(--mantine-color-body)'}
                fullWidth
                size="sm"
                fz={'xs'}
                fw={500}
                onClick={handleSend}
              >
                {props.form.values.payBill ? 'Pay' : 'Send'}
              </Button>
            </Group>
          </Stack>
        )}
      </Modal>

      <span
        onClick={() => {
          if (!props?.disabled) open();
        }}
        style={{ width: '100%' }}
      >
        {children}
      </span>
    </>
  );
}
