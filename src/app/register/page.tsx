import type { Metadata } from "next";

import RegisterForm from "../../components/RegisterForm";

export const metadata: Metadata = {
  title: "Opret bruger",
  description: "Opret en konto hos Din Mægler.",
};

export default function RegisterPage() {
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
          Opret bruger
        </h1>

      </section>

      <section className="px-5 py-16">

        <RegisterForm />

      </section>

    </main>
  );
}