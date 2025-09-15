import { Link, createFileRoute } from "@tanstack/react-router";
import { useUser } from "../UserContext";
import {
  Alert,
  Button,
  FormLabel,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { MuiTelInput, MuiTelInputProps } from "mui-tel-input";

import classes from "../styles/profile.module.scss";

export const Route = createFileRoute("/profile")({
  component: Profile,
});

const PREFERRED_COUNTRIES = [
  "CZ",
  "SK",
] as MuiTelInputProps["preferredCountries"];

function Profile() {
  const { user, loading, error } = useUser();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!user) return <div>No customer found</div>;

  return (
    <>
      <Typography variant="h1">Osobní údaje</Typography>
      <Alert sx={{ marginBottom: 2.5 }}>
        Údaje se použijí v příštích rezervacích, které se tím zrychlí.
      </Alert>
      <Grid container direction="column" spacing={2}>
        <Grid container direction="column" spacing={0}>
          <FormLabel htmlFor="profile-name">Jméno</FormLabel>
          <TextField
            id="profile-name"
            variant="outlined"
            size="small"
            hiddenLabel
            value={user.name}
          />
        </Grid>
        <Grid container direction="column" spacing={0}>
          <FormLabel htmlFor="profile-surname">Příjmení</FormLabel>
          <TextField
            id="profile-surname"
            variant="outlined"
            size="small"
            hiddenLabel
            value={user.surname}
          />
        </Grid>
        <Grid container direction="column" spacing={0}>
          <FormLabel htmlFor="profile-email">E-mail</FormLabel>
          <TextField
            id="profile-email"
            variant="outlined"
            size="small"
            hiddenLabel
            value={user.email}
          />
        </Grid>
        <Grid container direction="column" spacing={0}>
          <FormLabel htmlFor="profile-email">Telefon</FormLabel>
          <MuiTelInput
            value={user.phone ?? ""}
            preferredCountries={PREFERRED_COUNTRIES}
            size="small"
          />
        </Grid>
        <Grid container direction="column" className={classes.buttonWrapper}>
          <Button variant="submit">Uložit</Button>
          <Link to="#" className={classes.changePasswordLink}>
            Změnit heslo
          </Link>
        </Grid>
      </Grid>
    </>
  );
}
