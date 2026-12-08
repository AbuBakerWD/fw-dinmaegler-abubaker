import { apiFetch } from "./api";

import type {
  Agent,
  AgentsResponse,
  AgentResponse,
} from "../types/agent";

export async function getAgents(
  limit?: number
): Promise<Agent[]> {
  const endpoint = limit
    ? `/agents?limit=${limit}`
    : "/agents";

  const response =
    await apiFetch<AgentsResponse>(endpoint);

  return response.data;
}

export async function getAgentBySlug(
  slug: string
): Promise<Agent> {
  const response =
    await apiFetch<AgentResponse>(
      `/agents/${encodeURIComponent(slug)}`
    );

  return response.data;
}