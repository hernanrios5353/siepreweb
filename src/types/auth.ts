export type UserRole = 'ADMIN' | 'USER';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
}

export interface AuthenticatedUser {
  sub: string;
  email: string;
  role: UserRole;
}

export interface AuthTokenPayload {
  accessToken: string;
  tokenType: 'Bearer';
  expiresIn: number;
}

export interface LoginResponse extends AuthTokenPayload {
  message: string;
  user: AuthUser;
}

export interface RegisterResponse extends AuthTokenPayload {
  message: string;
  user: AuthUser;
}

export interface MeResponse {
  message: string;
  user: AuthenticatedUser;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
}