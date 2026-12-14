export interface SubscriberCredentials {
  email: string;
}

export interface NewsletterState {
  success: boolean;
  message: string;
  errors?: {
    email?: string[];
  };
}