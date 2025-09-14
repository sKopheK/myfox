import { useQuery } from "@apollo/client";
import { createFileRoute } from "@tanstack/react-router";
import { GET_CUSTOMER } from "../graphql/customer";

export const Route = createFileRoute("/profile")({
  component: Profile,
});

function Profile() {
  const { data, loading, error } = useQuery(GET_CUSTOMER, {
    variables: { where: { id: process.env.REACT_APP_CUSTOMER_ID } },
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data?.getCustomer) return <div>No customer found</div>;

  return (
    <div>
      <h1>Osobní údaje</h1>
      <p>
        Name: {data.getCustomer.name} {data.getCustomer.surname}
      </p>
      <p>Email: {data.getCustomer.email}</p>
      <p>Phone: {data.getCustomer.phone}</p>
    </div>
  );
}
