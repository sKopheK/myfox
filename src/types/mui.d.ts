declare global {
  declare module "@mui/material/Button" {
    interface ButtonPropsVariantOverrides {
      submit: true;
    }
  }
}
