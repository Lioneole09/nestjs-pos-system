export interface JwtPayload {
  sub: string;
  email: string;
  role: 'CAHIER' | 'ADMIN' | 'CUSTOMER';
}

export interface RequestWithUser {
  user?: JwtPayload;
}
