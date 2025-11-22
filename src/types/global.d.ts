declare global {
  namespace NodeJS {
    interface ProcessEnv {
      secretKey: string;
      DB_URL: string;
      DB_NAME: string;
      PORT: string;
      NODE_ENV: string;
      EMAIL_USER: string;
      EMAIL_PASS: string;
    }
  }

  interface Window {
    example1: string;
  }

  var example12: string;

  namespace Express {
    interface Request {
      user?: UserToken;
    }
  }
}

export {};