import "server-only";

import type {
  SubscriberCredentials,
} from "../types/newsletter";

async function subscriberRequest(
  method: "POST" | "DELETE",
  credentials: SubscriberCredentials
): Promise<void> {
  const apiUrl = process.env.API_URL;

  if (!apiUrl) {
    throw new Error("API_URL is missing");
  }

  const response = await fetch(
    `${apiUrl.replace(/\/+$/, "")}/subscribers`,
    {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      `Subscriber request failed: ${response.status}`
    );
  }
}

export async function createSubscriber(
  credentials: SubscriberCredentials
): Promise<void> {
  await subscriberRequest("POST", credentials);
}

export async function deleteSubscriber(
  credentials: SubscriberCredentials
): Promise<void> {
  await subscriberRequest("DELETE", credentials);
}