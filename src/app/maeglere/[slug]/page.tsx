import { Suspense } from "react";
import Link from "next/link";

import AgentDetails from "../../../components/AgentDetails";

import { getAgentBySlug } from "../../../lib/agents";

import type { Agent } from "../../../types/agent";

interface AgentPageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function AgentContent({
  params,
}: AgentPageProps) {
  const { slug } = await params;

  let agent: Agent | null = null;

  try {
    agent = await getAgentBySlug(slug);
  } catch (error) {
    console.error("Could not fetch agent:", error);
  }

  if (!agent) {
    return (
      <section className="px-5 py-24 text-center">

        <h1 className="mb-5 text-3xl font-bold">
          Medarbejderen kunne ikke findes
        </h1>

        <p className="mb-8 text-gray-600">
          Prøv igen senere, eller se alle vores
          medarbejdere.
        </p>

        <Link
          href="/maeglere"
          className="inline-block bg-[#162a41] px-6 py-3 text-white"
        >
          Se alle medarbejdere
        </Link>

      </section>
    );
  }

  return <AgentDetails agent={agent} />;
}

export default function AgentPage({
  params,
}: AgentPageProps) {
  return (
    <main>

      <Suspense
        fallback={
          <p className="py-24 text-center">
            Indlæser medarbejder...
          </p>
        }
      >

        <AgentContent params={params} />

      </Suspense>

    </main>
  );
}