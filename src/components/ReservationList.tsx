import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import { FC } from "react";
import { ReservationFragment } from "../types/__generated__/graphql";
import { Reservation } from "./Reservation";

type ReservationListProps = {
  data?: ReservationFragment[] | null;
  onFetchMore: () => void;
  fetching?: boolean
};

export const ReservationList: FC<ReservationListProps> = ({
  data,
  onFetchMore,
  fetching,
}) => {
  return (
    <>
      <Grid component="ul" spacing={1.5} container>
        {data?.map((reservation) => (
          <Grid component="li" key={reservation.id} size={{ xs: 12, md: 6, lg: 4 }}>
            <Reservation reservation={reservation} />
          </Grid>
        ))}
      </Grid>
      <Grid marginTop={3} justifyContent="center" container>
        <Button onClick={onFetchMore} loading={fetching}>Načíst další</Button>
      </Grid>
    </>
  );
};
