import { Button, FormLabel, Grid, TextField, Typography } from "@mui/material";
import { Link } from "@tanstack/react-router";
import { MuiTelInput, MuiTelInputProps } from "mui-tel-input";
import { FormProvider, useForm } from "react-hook-form";

import { FC } from "react";
import { GetCustomerQuery } from "../types/__generated__/graphql";
import classes from "./ProfileForm.module.scss";

type ProfileFormData = {
  name: string;
  surname: string;
  email: string;
  phone: string;
};

type ProfileFormProps = {
  user: NonNullable<GetCustomerQuery["getCustomer"]>;
};

const PREFERRED_COUNTRIES = [
  "CZ",
  "SK",
] as MuiTelInputProps["preferredCountries"];

export const ProfileForm: FC<ProfileFormProps> = ({ user }) => {
  const form = useForm<ProfileFormData>({
    defaultValues: {
      name: user.name ?? "",
      surname: user.surname ?? "",
      email: user.email ?? "",
      phone: user.phone ?? "",
    },
  });

  const { register, handleSubmit } = form;

  const onSubmit = (data: ProfileFormData) => {
    console.log(data);
  };

  return (
    <>
      <FormProvider {...form}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container direction="column" spacing={2}>
            <Grid container direction="column" spacing={0}>
              <FormLabel htmlFor="profile-name">Jméno</FormLabel>
              <TextField
                id="profile-name"
                variant="outlined"
                size="small"
                hiddenLabel
                {...register("name", { required: "Vyplňte Vaše jméno" })}
              />
              <Typography variant="caption" color="error">
                {form.formState.errors.surname?.message}
              </Typography>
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
              <Typography variant="caption" color="error">
                {form.formState.errors.surname?.message}
              </Typography>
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
            <Grid
              container
              direction="column"
              className={classes.buttonWrapper}
            >
              <Button variant="submit" type="submit">
                Uložit
              </Button>
              <Link to="#" className={classes.changePasswordLink}>
                Změnit heslo
              </Link>
            </Grid>
          </Grid>
        </form>
      </FormProvider>
    </>
  );
};
