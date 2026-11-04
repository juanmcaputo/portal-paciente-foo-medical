// SPDX-FileCopyrightText: Copyright Orangebot, Inc. and Medplum contributors
// SPDX-License-Identifier: Apache-2.0
//
// MiniPACS: "olvide mi contrasenia". Medplum manda el mail con el link a SetPasswordPage.
import { BackgroundImage, Box, SimpleGrid } from '@mantine/core';
import { ResetPasswordForm } from '@medplum/react';
import type { JSX } from 'react';
import { useNavigate } from 'react-router';

export function ResetPasswordPage(): JSX.Element {
  const navigate = useNavigate();
  return (
    <SimpleGrid cols={2}>
      <Box pt={100} pb={200}>
        <ResetPasswordForm
          projectId={import.meta.env.MEDPLUM_PROJECT_ID}
          recaptchaSiteKey={import.meta.env.RECAPTCHA_SITE_KEY}
          onSignIn={() => navigate('/signin')?.catch(console.error)}
        />
      </Box>
      <BackgroundImage src="https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-1.2.1&amp;ixid=eyJhcHBfaWQiOjEyMDd9&amp;auto=format&amp;fit=crop&amp;w=1567&amp;q=80" />
    </SimpleGrid>
  );
}
