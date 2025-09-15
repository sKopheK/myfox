import { TypedDocumentNode, gql } from "@apollo/client";
import {
  GetCustomerQuery,
  GetCustomerQueryVariables,
  UpdateCustomerMutation,
  UpdateCustomerMutationVariables,
} from "../types/__generated__/graphql";

export const GET_CUSTOMER: TypedDocumentNode<
  GetCustomerQuery,
  GetCustomerQueryVariables
> = gql`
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

export const UPDATE_CUSTOMER: TypedDocumentNode<UpdateCustomerMutation, UpdateCustomerMutationVariables> = gql`
  mutation UpdateCustomer(
    $data: CustomerUpdateInput!
    $where: CustomerExtendedWhereUniqueInput!
  ) {
    updateCustomer(data: $data, where: $where) {
      id
      name
      surname
      email
      phone
    }
  }
`;
