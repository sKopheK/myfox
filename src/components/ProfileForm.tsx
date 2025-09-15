import { FC, ReactElement, useState } from "react";

import { useMutation } from "@apollo/client";
import {
  Alert,
  AlertProps,
  Button,
  FormLabel,
  Grid,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import { Link } from "@tanstack/react-router";
import { MuiTelInput, MuiTelInputProps, matchIsValidTel } from "mui-tel-input";
import { Controller, FormProvider, useForm } from "react-hook-form";

import { GetCustomerQuery } from "../types/__generated__/graphql";

import { UPDATE_CUSTOMER } from "../graphql/customer";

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
  const [toast, setToast] =
    useState<[ReactElement | string, AlertProps["severity"] | undefined]>();
  const handleHideError = () => setToast(undefined);

  const [mutate, { loading }] = useMutation(UPDATE_CUSTOMER, {
    onError: () =>
      setToast(["Při ukládání osobních údajů nastala chyba", "error"]),
    onCompleted: () =>
      setToast(["Osobních údaje byly úspěšně uloženy", "success"]),
  });

  const form = useForm<ProfileFormData>({
    defaultValues: {
      name: user.name ?? "",
      surname: user.surname ?? "",
      email: user.email ?? "",
      phone: user.phone ?? "",
    },
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = form;

  const onSubmit = (data: ProfileFormData) => {
    mutate({
      variables: {
        data: {
          name: data.name,
          surname: data.surname,
          email: data.email,
          phone: data.phone,
        },
        where: {
          id: user.id,
        },
      },
    });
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
                {errors.name?.message}
              </Typography>
            </Grid>
            <Grid container direction="column" spacing={0}>
              <FormLabel htmlFor="profile-surname">Příjmení</FormLabel>
              <TextField
                id="profile-surname"
                variant="outlined"
                size="small"
                hiddenLabel
                {...register("surname", { required: "Vyplňte Vaše příjmení" })}
              />
              <Typography variant="caption" color="error">
                {errors.surname?.message}
              </Typography>
            </Grid>
            <Grid container direction="column" spacing={0}>
              <FormLabel htmlFor="profile-email">E-mail</FormLabel>
              <TextField
                id="profile-email"
                variant="outlined"
                size="small"
                hiddenLabel
                type="email"
                {...register("email", { required: "Vyplňte Váš e-mail" })}
              />
              <Typography variant="caption" color="error">
                {errors.email?.message}
              </Typography>
            </Grid>
            <Grid container direction="column" spacing={0}>
              <FormLabel htmlFor="profile-email">Telefon</FormLabel>
              <Controller
                name="phone"
                control={control}
                rules={{
                  validate: (value) =>
                    !value || matchIsValidTel(value) || "Neplatné telefonní číslo",
                }}
                render={({ field: { onChange, value } }) => (
                  <MuiTelInput
                    value={value}
                    preferredCountries={PREFERRED_COUNTRIES}
                    size="small"
                    onChange={onChange}
                  />
                )}
              />
              <Typography variant="caption" color="error">
                {errors.phone?.message}
              </Typography>
            </Grid>
            <Grid
              container
              direction="column"
              className={classes.buttonWrapper}
            >
              <Button variant="submit" type="submit" loading={loading}>
                Uložit
              </Button>
              <Link to="#" className={classes.changePasswordLink}>
                Změnit heslo
              </Link>
            </Grid>
          </Grid>
        </form>
      </FormProvider>
      <Snackbar
        open={!!toast}
        autoHideDuration={6000}
        onClose={handleHideError}
      >
        <Alert
          onClose={handleHideError}
          severity={toast?.[1]}
          sx={{ width: "100%" }}
        >
          {toast?.[0]}
        </Alert>
      </Snackbar>
    </>
  );
};
