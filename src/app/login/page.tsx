import type { Metadata } from "next";
import { Suspense } from "react";

import LoginForm from "../../components/LoginForm";

export const metadata: Metadata = {
  title: "Log ind",
  description: "Log ind på din konto hos Din Mægler.",
};

interface LoginPageProps {
  searchParams: Promise<{
    registered?: string;
  }>;
}

async function RegistrationNotice({
  searchParams,
}: LoginPageProps) {
  const params = await searchParams;

  if (params.registered !== "1") {
    return null;
  }

  return (
    <p
      role="status"
      className="mx-auto mb-6 max-w-xl bg-green-100 p-4 text-green-700"
    >
      Din bruger er oprettet. Du kan nu logge ind.
    </p>
  );
}

export default function LoginPage({
  searchParams,
}: LoginPageProps) {
  return (
    <main className="bg-white">

      <section
        className="bg-cover bg-center px-5 py-16 text-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(22,42,65,0.85), rgba(22,42,65,0.85)), url('/images/banner-large.jpg')",
        }}
      >

        <h1 className="text-4xl font-bold">
          Log ind
        </h1>

      </section>

      <section className="px-5 py-16">

        <Suspense fallback={null}>
          <RegistrationNotice
            searchParams={searchParams}
          />
        </Suspense>

        <LoginForm />

      </section>

    </main>
  );
}