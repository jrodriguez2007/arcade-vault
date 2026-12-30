import { Suspense } from "react";
import { AuthForm, AuthFormFromUrl } from "@/components/auth-form";

export default function AuthPage() {
  return (
    // La página se prerenderiza sin conocer los parámetros de la URL.
    <Suspense fallback={<AuthForm urlTab="in" />}>
      <AuthFormFromUrl />
    </Suspense>
  );
}
