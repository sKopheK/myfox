declare global {
  namespace NodeJS {
    interface ProcessEnv {
      REACT_APP_GRAPHQL_URL: string;
      REACT_APP_API_KEY: string;
      REACT_APP_DEVELOPMENT_MODE: string;
      REACT_APP_CUSTOMER_ID: string;
    }
  }
}

// convert to module
export {};
