// SPDX-FileCopyrightText: Copyright Orangebot, Inc. and Medplum contributors
// SPDX-License-Identifier: Apache-2.0
import { AppShell } from '@mantine/core';
import { ErrorBoundary, useMedplum } from '@medplum/react';
import { Suspense, useEffect } from 'react';
import type { JSX } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { Router } from './Router';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Loading } from './components/Loading';
import { RegisterPage } from './pages/RegisterPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { SetPasswordPage } from './pages/SetPasswordPage';
import { SignInPage } from './pages/SignInPage';
import { LandingPage } from './pages/landing';

export function App(): JSX.Element | null {
  const medplum = useMedplum();
  const { pathname } = useLocation();
  const conSesion = !!medplum.getProfile();
  // MiniPACS: las paginas de contrasenia son para quien no esta logueado. Si se abren con una sesion iniciada
  // (el link del mail, en un navegador donde quedo otro usuario), se cierra esa sesion y se muestra el formulario.
  const cerrarSesion = conSesion && /^\/(setpassword|resetpassword)(\/|$)/.test(pathname);

  useEffect(() => {
    if (cerrarSesion) {
      medplum.signOut().catch(console.error);
    }
  }, [cerrarSesion, medplum]);

  if (medplum.isLoading() || cerrarSesion) {
    return null;
  }

  if (!medplum.getProfile()) {
    return (
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="signin" element={<SignInPage />} />
        <Route path="resetpassword" element={<ResetPasswordPage />} />
        <Route path="setpassword/:id/:secret" element={<SetPasswordPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    );
  }

  return (
    <AppShell header={{ height: 80 }}>
      <Header />
      <AppShell.Main>
        <ErrorBoundary>
          <Suspense fallback={<Loading />}>
            <Router />
          </Suspense>
        </ErrorBoundary>
      </AppShell.Main>
      <Footer />
    </AppShell>
  );
}
