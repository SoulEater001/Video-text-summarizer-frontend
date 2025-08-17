// app/login/page.tsx (Server Component)
export const metadata = {
  title: 'Login - LightScript',
  description: 'Login to your LightScript account to access services',
};

import LoginForm from './LoginForm';

export default function LoginPage() {
  return <LoginForm />;
}
