import Link from "next/link";

import AgentCard from "./AgentCard";
import { getAgents } from "../lib/agents";
import type { Agent } from "../types/agent";

export default async function FeaturedAgents() {
  let agents: Agent[] = [];
  let failed = false;

  try {
    agents = await getAgents(3);
  } catch (error) {
    console.error("Could not fetch agents:", error);
    failed = true;
  }

  return (
    <section className="bg-white px-5 py-20">

      <div className="mx-auto max-w-6xl">

        <div className="mb-12 text-center">

          <h2 className="mb-4 text-4xl font-bold text-[#162a41]">
            Mød vores engagerede medarbejdere
          </h2>

          <p className="mx-auto max-w-2xl text-gray-600">
            Vores dygtige ejendomsmæglere står klar
            til at hjælpe dig med dit næste boligkøb.
          </p>

        </div>

        {failed ? (

          <p role="alert" className="text-center text-red-700">
            Medarbejderne kunne ikke hentes.
          </p>

        ) : agents.length === 0 ? (

          <p className="text-center">
            Ingen medarbejdere fundet.
          </p>

        ) : (

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {agents.map((agent) => (
              <AgentCard
                key={agent.id}
                agent={agent}
              />
            ))}

          </div>

        )}

        <div className="mt-12 text-center">

          <Link
            href="/maeglere"
            className="inline-block bg-[#162a41] px-8 py-4 font-medium text-white hover:bg-[#263f59]"
          >
            Se alle mæglere
          </Link>

        </div>

      </div>

    </section>
  );
}