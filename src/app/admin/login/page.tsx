import type { Metadata } from "next";

import { login } from "@/app/admin/_actions/auth";
import { Container } from "@/presentation/components/atoms/container";
import { Heading } from "@/presentation/components/atoms/heading";
import { LoginForm } from "@/presentation/components/organisms/login-form";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <Container className="py-16">
      <main className="mx-auto grid max-w-md gap-6">
        <Heading as="h1" size="md">
          Studio admin
        </Heading>
        <LoginForm action={login} />
      </main>
    </Container>
  );
}
