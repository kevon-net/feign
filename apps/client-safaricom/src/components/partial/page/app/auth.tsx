'use client';

import { useAuthCode } from '@/hooks/auth';
import { Button, Stack, TextInput } from '@mantine/core';
import { useField } from '@mantine/form';
import React, { useState } from 'react';
import LayoutSection from '@repo/components/layout/section';
import { SECTION_SPACING } from '@repo/constants/sizes';

export default function Auth() {
  const { handleAuthorize } = useAuthCode();

  const [code, setCode] = useState('');

  return (
    <LayoutSection id="auth-code" containerized={'xs'}>
      <Stack
        align="center"
        ta={'center'}
        mih={'100vh'}
        justify="center"
        py={SECTION_SPACING}
      >
        <TextInput
          aria-label="Code"
          placeholder="****"
          inputMode="numeric"
          maxLength={4}
          styles={{ input: { textAlign: 'center', letterSpacing: 8 } }}
          value={code}
          onChange={(event) => setCode(event.currentTarget.value)}
        />

        <Button
          onClick={() => handleAuthorize({ code })}
          c={'var(--mantine-color-body)'}
          tt={'uppercase'}
          disabled={code.length != 4}
        >
          Log In
        </Button>
      </Stack>
    </LayoutSection>
  );
}
