"use client";

import Button from "./Button";

const GoogleIcon = () => (
  <svg
    viewBox="0 0 48 48"
    className="w-4 h-4"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.74 1.22 9.25 3.6l6.9-6.9C35.82 2.3 30.27 0 24 0 14.61 0 6.36 5.38 2.44 13.22l8.03 6.23C12.5 13.12 17.8 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.1 24.5c0-1.64-.15-3.21-.42-4.73H24v9h12.42c-.54 2.9-2.2 5.36-4.7 7.03l7.2 5.6C43.98 37.36 46.1 31.4 46.1 24.5z"
    />
    <path
      fill="#FBBC05"
      d="M10.47 28.45A14.5 14.5 0 0 1 9.5 24c0-1.55.27-3.04.76-4.45l-8.03-6.23A23.94 23.94 0 0 0 0 24c0 3.77.9 7.34 2.23 10.68l8.24-6.23z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.27 0 11.54-2.07 15.39-5.64l-7.2-5.6c-2 1.35-4.56 2.14-8.19 2.14-6.2 0-11.5-3.62-13.53-8.95l-8.24 6.23C6.36 42.62 14.61 48 24 48z"
    />
  </svg>
);

const GoogleLoginButton = () => {
  return (
    <Button
      variant="outline"
      size="md"
      fullWidth
      iconLeft={<GoogleIcon />}
      onClick={() => {
        console.log("Google login clicked"); // placeholder
      }}
    >
      Continue with Google
    </Button>
  );
};

export default GoogleLoginButton;
