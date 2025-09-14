import { createFileRoute } from "@tanstack/react-router";
import { useUser } from "../UserContext";

export const Route = createFileRoute("/profile")({
  component: Profile,
});

function Profile() {
  const { user, loading, error } = useUser()

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!user) return <div>No customer found</div>;

  return (
    <div>
      <h1>Osobní údaje</h1>
      <p>
        Name: {user.name} {user.surname}
      </p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
    </div>
  );
}
