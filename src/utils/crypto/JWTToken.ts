import jwt from 'jsonwebtoken';

export class TokenJWT {
  private secret: string;

  constructor(secret: string) {
    this.secret = secret;
  }

  createToken(string: unknown) {
    const token = jwt.sign(JSON.stringify(string), this.secret);

    return token;
  }

  decodeToken<T>(string: string): T {
    if (!string) return null;

    try {
      const token = jwt.verify(string, this.secret);

      return token as unknown as T;
    } catch {
      return null;
    }
  }
}
