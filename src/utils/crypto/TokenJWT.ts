// import jwt from 'jsonwebtoken';

// type TokenContent<T> = {
//   exp: number;
//   content: T;
// };

// export class TokenJWT {
//   private secret: string;

//   constructor(secret: string) {
//     this.secret = secret;
//   }

//   createToken<T>(data: T, expiration?: number /* expiration date in ms since epoch */): string {
//     const msSinceEpoch = Date.now();
//     const threeMonthsMs = 1000 * 60 * 60 * 24 * 30 * 3;
//     const expirationDateDefault = msSinceEpoch + threeMonthsMs;

//     const tokenContent: TokenContent<T> = {
//       exp: expiration || expirationDateDefault,
//       content: data,
//     };

//     const token = jwt.sign(JSON.stringify(tokenContent), this.secret, {
//       algorithm: 'HS512',
//     });

//     return token;
//   }

//   decodeToken<T>(string: string): T {
//     if (!string) return null;

//     const msSinceEpoch = Date.now();

//     try {
//       const token: TokenContent<T> = jwt.verify(string, this.secret) as TokenContent<T>;

//       if (token.exp < msSinceEpoch) {
//         return null;
//       }

//       return token.content;
//     } catch (error) {
//       console.error(error);

//       return null;
//     }
//   }
// }
