import type { Metadata } from "next";
import { Suspense } from "react";

import AgentCard from "../../components/AgentCard";
import { getAgents } from "../../lib/agents";
import type { Agent } from "../../types/agent";

export const metadata: Metadata = {
  title: "Mæglere",
  description:
    "Mød vores engagerede ejendomsmæglere hos Din Mægler.",
};

async function AgentsList() {
  let agents: Agent[] = [];
  let failed = false;

  try {
    agents = await getAgents();
  } catch (error) {
    console.error("Could not fetch agents:", error);
    failed = true;
  }

  if (failed) {
    return (
      <p role="alert" className="bg-red-100 p-6 text-red-700">
        Medarbejderne kunne ikke hentes.
        Prøv igen senere.
      </p>
    );
  }

  if (agents.length === 0) {
    return (
      <p className="text-center">
        Ingen medarbejdere fundet.
      </p>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

      {agents.map((agent) => (
        <AgentCard
          key={agent.id}
          agent={agent}
        />
      ))}

    </div>
  );
}

export default function MaeglerePage() {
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
          Medarbejdere i Roskilde
        </h1>

      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">

        <Suspense
          fallback={
            <p className="text-center">
              Indlæser medarbejdere...
            </p>
          }
        >
          <AgentsList />
        </Suspense>

      </section>

    </main>
  );
}