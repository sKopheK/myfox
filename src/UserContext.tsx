import { ApolloError, useQuery } from "@apollo/client";
import { FC, PropsWithChildren, createContext, useContext } from "react";
import { GET_CUSTOMER } from "./graphql/customer";
import { GetCustomerQuery } from "./types/__generated__/graphql";

interface UserContextType {
  user: GetCustomerQuery["getCustomer"] | undefined;
  loading: boolean;
  error: ApolloError | undefined;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: FC<PropsWithChildren> = ({ children }) => {
  const {
    data: { getCustomer: user } = {},
    loading,
    error,
  } = useQuery(GET_CUSTOMER, {
    variables: { where: { id: process.env.REACT_APP_CUSTOMER_ID } },
  });

  const value: UserContextType = {
    user,
    loading,
    error,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
