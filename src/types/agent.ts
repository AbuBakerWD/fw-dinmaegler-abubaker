import type { HomeThumbnail } from "./home";

export interface Agent {
  id: string;
  name: string;
  slug: string;
  title: string;
  phone: string;
  email: string;
  description: string;
  createdAt: string;
  image: HomeThumbnail;
}

export interface AgentsResponse {
  data: Agent[];
  meta: {
    count: number;
  };
}

export interface AgentResponse {
  data: Agent;
}
