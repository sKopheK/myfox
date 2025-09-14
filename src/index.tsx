import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";

import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import { loadErrorMessages, loadDevMessages } from "@apollo/client/dev";

const client = new ApolloClient({
  link: new HttpLink({
    uri: process.env.REACT_APP_GRAPHQL_URL,
    headers: {
      "X-Api-Key": process.env.REACT_APP_API_KEY || "",
    },
  }),
  cache: new InMemoryCache(),
});

if (process.env.REACT_APP_DEVELOPMENT_MODE === 'true') {
  loadDevMessages();
  loadErrorMessages();
}

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </React.StrictMode>
);
