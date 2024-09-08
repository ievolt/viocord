import { boolean } from "zod";

// This file is needed to support autocomplete for process.env
export {};

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      // neon databse url
      DATABASE_URL: string;

      // app base url
      NEXT_PUBLIC_BASE_URL: string;

      // livekit api keys and public url
      LIVEKIT_API_KEY: string;
      LIVEKIT_API_SECRET: string;
      NEXT_PUBLIC_LIVEKIT_URL: string;

      // JWT Configuration
      JWT_SECRET_KEY: string;
      JWT_EXPIRES_IN: number;
    }
  }
}
