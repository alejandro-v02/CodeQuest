export interface JwtPayload {
  sub: string;
  email: string;
  // Added by the JWT library when the token is signed.
  iat?: number;
}
