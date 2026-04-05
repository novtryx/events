"use client"
import LoginForm from "@/components/ui/LoginForm";

const LoginPage = () => {
  return (
        <LoginForm
            onSubmit={async ({ email, password }) => {
              // wire up your auth here
              console.log({ email, password });
            }}
            logoHref="/"
            registerHref="/register"
            forgotPasswordHref="/forgot-password"
          />
  );
};

export default LoginPage;