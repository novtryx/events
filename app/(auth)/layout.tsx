// app/(auth)/layout.tsx
import AuthWrapper from '@/components/pages/auth/Authwrapper';
import { ReactNode } from 'react';

type AuthWrapperProps = {
  children: ReactNode;
};

export default function AuthLayout({ children }: AuthWrapperProps) {
  return <AuthWrapper>{children}</AuthWrapper>;
}
