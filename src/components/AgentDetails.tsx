import Link from "next/link";
import { Phone, Mail, Search } from "lucide-react";

import PropertyImage from "./PropertyImage";
import AgentContactForm from "./AgentContactForm";

import type { Agent } from "../types/agent";

interface AgentDetailsProps {
  agent: Agent;
}

export default function AgentDetails({
  agent,
}: AgentDetailsProps) {
  return (
    <>

      <section
        className="bg-cover bg-center px-5 py-16 text-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(22,42,65,0.85), rgba(22,42,65,0.85)), url('/images/banner-large.jpg')",
        }}
      >

        <h1 className="text-4xl font-bold">
          Kontakt en medarbejder
        </h1>

      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-3">

        <div className="lg:col-span-2">

          <section className="grid gap-8 border-b border-gray-200 pb-10 md:grid-cols-2">

            <div className="h-64 overflow-hidden bg-slate-100">

              <PropertyImage
                path={agent.image?.path}
                alt={agent.name}
              />

            </div>

            <div>

              <h2 className="text-3xl font-bold">
                {agent.name}
              </h2>

              <p className="mt-2 text-gray-600">
                {agent.title}
              </p>

              <div className="mt-6 space-y-4">

                <a
                  href={`tel:${agent.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 hover:underline"
                >
                  <Phone size={20} />
                  {agent.phone}
                </a>

                <a
                  href={`mailto:${agent.email}`}
                  className="flex items-center gap-3 break-all hover:underline"
                >
                  <Mail size={20} />
                  {agent.email}
                </a>

              </div>

            </div>

          </section>

          <section className="mt-10">

            <h2 className="mb-5 text-2xl font-bold">
              Om {agent.name}
            </h2>

            <p className="whitespace-pre-line leading-8 text-gray-600">
              {agent.description.replace(/\\n/g, "\n")}
            </p>

          </section>

          <AgentContactForm
            agentName={agent.name}
            agentEmail={agent.email}
          />

          <Link
            href="/maeglere"
            className="mt-8 inline-block border border-[#162a41] px-5 py-3 hover:bg-[#162a41] hover:text-white"
          >
            ← Tilbage til alle mæglere
          </Link>

        </div>

        <aside>

          <div className="border border-gray-200 p-6">

            <h2 className="mb-5 text-xl font-bold">
              Søg efter bolig
            </h2>

            <form
              action="/boliger"
              method="GET"
              className="space-y-4"
            >

              <label
                htmlFor="agent-property-search"
                className="sr-only"
              >
                Søg efter bolig
              </label>

              <input
                id="agent-property-search"
                name="q"
                type="search"
                required
                maxLength={100}
                placeholder="Indtast søgeord"
                className="w-full border border-gray-300 p-3"
              />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 bg-[#162a41] p-3 text-white"
              >
                <Search size={18} />
                Søg
              </button>

            </form>

          </div>

          <div className="mt-8 bg-[#162a41] p-8 text-white">

            <h2 className="mb-4 text-2xl font-bold">
              Din drømmebolig
            </h2>

            <p className="mb-6 leading-7">
              Vi hjælper dig med at finde
              dit næste hjem.
            </p>

            <Link
              href="/boliger"
              className="inline-block border border-white px-5 py-3 hover:bg-white hover:text-[#162a41]"
            >
              Se alle boliger
            </Link>

          </div>

        </aside>

      </div>

    </>
  );
}