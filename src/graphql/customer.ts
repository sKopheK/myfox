import { TypedDocumentNode, gql } from "@apollo/client";
import { GetCustomerQuery, GetCustomerQueryVariables } from "../types/__generated__/graphql";

export const GET_CUSTOMER: TypedDocumentNode<GetCustomerQuery, GetCustomerQueryVariables> = gql`
  query GetCustomer($where: CustomerExtendedWhereUniqueInput!) {
    getCustomer(where: $where) {
      id
      name
      surname
      email
      phone
    }
  }
`;