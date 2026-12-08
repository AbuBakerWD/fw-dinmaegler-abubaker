import Link from "next/link";
import { Mail, Phone } from "lucide-react";

import PropertyImage from "./PropertyImage";
import type { Agent } from "../types/agent";

interface AgentCardProps {
  agent: Agent;
}

export default function AgentCard({
  agent,
}: AgentCardProps) {
  return (
    <article className="overflow-hidden border border-gray-200 bg-white transition hover:shadow-lg">

      <Link href={`/maeglere/${agent.slug}`}>

        <div className="h-64 overflow-hidden bg-slate-100">

          <PropertyImage
            path={agent.image?.path}
            alt={agent.name}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
          />

        </div>

      </Link>

      <div className="p-6 text-center">

        <Link href={`/maeglere/${agent.slug}`}>

          <h2 className="text-xl font-bold text-[#162a41] hover:underline">
            {agent.name}
          </h2>

        </Link>

        <p className="mt-2 text-sm text-gray-600">
          {agent.title}
        </p>

        <div className="mt-5 flex justify-center gap-5">

          <a
            href={`mailto:${agent.email}`}
            aria-label={`Send mail til ${agent.name}`}
            className="text-[#162a41] hover:opacity-60"
          >
            <Mail size={21} />
          </a>

          <a
            href={`tel:${agent.phone.replace(/\s/g, "")}`}
            aria-label={`Ring til ${agent.name}`}
            className="text-[#162a41] hover:opacity-60"
          >
            <Phone size={20} />
          </a>

        </div>

      </div>

    </article>
  );
}