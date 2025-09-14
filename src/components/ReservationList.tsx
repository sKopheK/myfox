import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import { FC } from "react";
import { ReservationFragment } from "../types/__generated__/graphql";
import { Reservation } from "./Reservation";

type ReservationListProps = {
  data?: ReservationFragment[] | null;
  onFetchMore: () => void;
  loading?: boolean
};

export const ReservationList: FC<ReservationListProps> = ({
  data,
  onFetchMore,
  loading,
}) => {
  return (
    <>
      <Grid component="ul" rowGap={1.5} container direction="column">
        {data?.map((reservation) => (
          <li key={reservation.id}>
            <Reservation reservation={reservation} />
          </li>
        ))}
      </Grid>
      <Grid marginTop={3} justifyContent="center" container>
        <Button onClick={onFetchMore} loading={loading}>Načíst další</Button>
      </Grid>
    </>
  );
};
