import React from "react";
import ReactDOM from "react-dom/client";

import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { loadDevMessages, loadErrorMessages } from "@apollo/client/dev";
import { ApolloProvider } from "@apollo/client/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { RouterProvider, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";

import { UserProvider } from "./UserContext";

import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

import "./styles/general.scss";

const router = createRouter({ routeTree });
const theme = createTheme({
  typography: {
    fontFamily: [
      "Inter",
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(","),
    h1: {
      fontSize: 22,
      fontWeight: 600,
      color: "var(--heading-color)",
      marginBottom: "1rem",
    },
    h2: {
      fontSize: 18,
      fontWeight: 600,
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "var(--top-bar-bg)",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0px 0px 17px 3px #0000001A",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          color: "var(--button-text)",
          backgroundColor: "var(--button-bg)",
        },
      },
      defaultProps: {
        disableElevation: true,
      },
      variants: [
        {
          props: { variant: "submit" },
          style: {
            textTransform: "uppercase",
            width: "100%",
            backgroundColor: "var(--button-submit-bg)",
            color: "var(--button-submit-text)",
          },
        },
      ],
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontSize: 14,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          fontSize: 14,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          alignItems: "center",
        },
        standardInfo: {
          backgroundColor: "var(--alert-info-bg)",
          color: "var(--alert-info-text)",
        },
        standardSuccess: {
          backgroundColor: "var(--alert-success-bg)",
          color: "var(--alert-success-text)",
        },
      },
      defaultProps: {
        iconMapping: {
          info: (
            <svg
              width="30"
              height="30"
              viewBox="0 0 30 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="15"
                cy="15"
                r="14.25"
                stroke="black"
                strokeWidth="1.5"
              />
              <path
                d="M16.4629 8.46094C16.4629 8.7474 16.3392 9.01432 16.0918 9.26172C15.8509 9.5026 15.61 9.62305 15.3691 9.62305C15.3171 9.63607 15.2747 9.64258 15.2422 9.64258L15.0273 9.66211C14.7018 9.66211 14.4089 9.55469 14.1484 9.33984C13.8945 9.125 13.7676 8.84831 13.7676 8.50977V8.33398C13.7676 7.99544 13.901 7.71224 14.168 7.48438C14.4414 7.25 14.7539 7.13281 15.1055 7.13281H15.1543L15.4863 7.17188C15.6882 7.17188 15.8965 7.28255 16.1113 7.50391C16.3327 7.71875 16.4434 7.93685 16.4434 8.1582L16.4629 8.24609V8.46094ZM13.3574 12.8164C13.0189 12.6536 12.8496 12.5007 12.8496 12.3574C12.8496 12.2142 12.918 12.1003 13.0547 12.0156C13.5299 11.7292 14.2819 11.5859 15.3105 11.5859H15.5938C15.9453 11.5859 16.1439 11.7487 16.1895 12.0742C16.2155 12.25 16.2285 13.4349 16.2285 15.6289C16.2285 17.8164 16.2741 19.0729 16.3652 19.3984C16.4564 19.7174 16.6745 19.9648 17.0195 20.1406C17.3646 20.3099 17.5371 20.4824 17.5371 20.6582C17.5371 20.9056 16.7298 21.0293 15.1152 21.0293L14.8223 21.0391H13.6309C13.1556 21.0391 12.918 20.9219 12.918 20.6875C12.918 20.4922 13.0612 20.3034 13.3477 20.1211C13.6406 19.9388 13.8424 19.737 13.9531 19.5156C14.0768 19.2747 14.1387 18.7116 14.1387 17.8262L14.1484 17.5137V17.2109L14.1582 16.752V16.4492L14.168 16.1465C14.168 14.6035 14.1159 13.7051 14.0117 13.4512C13.9141 13.1908 13.696 12.9792 13.3574 12.8164Z"
                fill="black"
              />
            </svg>
          ),
        },
      },
    },
  },
});

const client = new ApolloClient({
  link: new HttpLink({
    uri: process.env.REACT_APP_GRAPHQL_URL,
    headers: {
      "X-Api-Key": process.env.REACT_APP_API_KEY || "",
    },
  }),
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          listCalendars: {
            keyArgs: ["where"],
            merge(existing = [], incoming) {
              return [...existing, ...incoming];
            },
          },
        },
      },
    },
  }),
});

const queryClient = new QueryClient();

if (process.env.REACT_APP_DEVELOPMENT_MODE === "true") {
  loadDevMessages();
  loadErrorMessages();
}

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ApolloProvider client={client}>
        <QueryClientProvider client={queryClient}>
          <UserProvider>
            <RouterProvider router={router} />
          </UserProvider>
        </QueryClientProvider>
      </ApolloProvider>
    </ThemeProvider>
  </React.StrictMode>
);
