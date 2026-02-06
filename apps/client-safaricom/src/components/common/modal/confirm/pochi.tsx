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
import { UseFormReturnType } from '@mantine/form';
import { useRouter } from 'next/navigation';
import { useRecipientActions } from '@repo/hooks/actions/recipient';
import { useStoreRecipient } from '@repo/libraries/zustand/stores/recipient';

export default function Pochi({
  props,
  children,
}: {
  props: {
    form: UseFormReturnType<
      {
        name: string;
        existingPhone: string;
        phone: string;
        amount: string;
      },
      (values: { name: string; phone: string; amount: string }) => {
        name: string;
        existingPhone: string;
        phone: string;
        amount: string;
      }
    >;
    disabled?: boolean;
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

    const exists = recipients?.find(
      (ri) => ri.phone == formValues.phone.trim()
    );

    if (!exists) {
      recipientCreate({
        name: formValues.name.trim(),
        phone: formValues.phone.trim(),
      });
    }

    router.push(
      `/app/m-pesa/lipa-na-m-pesa/confirmed?name=${formValues.name}&phone=${formValues.phone}&amount=${formValues.amount}`
    );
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
                Send Money To:
              </Text>

              <TextInput
                aria-label="Name"
                placeholder="John Maina"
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
              {/* <Title order={3}>{'John Smith'}</Title> */}
            </div>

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
                Send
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
