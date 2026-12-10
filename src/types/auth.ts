export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export interface RegisterResponse {
  user: AuthUser;
}

export interface LoginResponse {
  user: {
    id: number;
    name: string;
    accessToken: string;
    validUntil: number;
  };
}

export interface AuthState {
  success: boolean;
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    password?: string[];
    confirmPassword?: string[];
  };
}