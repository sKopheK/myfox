import { Alert, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { useUser } from "../UserContext";

import { ProfileForm } from "../components/ProfileForm";

export const Route = createFileRoute("/profile")({
  component: Profile,
});

function Profile() {
  const { user, loading, error } = useUser();

  return (
    <>
      <Typography variant="h1">Osobní údaje</Typography>
      <Alert sx={{ marginBottom: 2.5 }} severity="info">
        Údaje se použijí v příštích rezervacích, které se tím zrychlí.
      </Alert>

      {loading && <div>Načítám uživatelská data...</div>}
      {!loading && !user && <div>Uživatel nebyl nalezen</div>}
      {error && <div>Nastala neočekávaná chyba, kontakujte prosím podporu</div>}

      {user && <ProfileForm user={user} />}
    </>
  );
}
