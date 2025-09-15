import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import { FC } from "react";
import { ReservationFragment } from "../types/__generated__/graphql";
import { Reservation } from "./Reservation";
import { Skeleton } from "@mui/material";

type ReservationListProps = {
  data?: ReservationFragment[] | null;
  onFetchMore?: () => void;
  fetching?: boolean;
  loading?: boolean;
};

export const ReservationList: FC<ReservationListProps> = ({
  data,
  onFetchMore,
  fetching,
  loading,
}) => {
  const reservations = loading
    ? Array.from<ReservationFragment>({ length: 5 })
    : data;
  return (
    <>
      <Grid component="ul" spacing={1.5} container>
        {reservations?.map((reservation, index) => (
          <Grid
            component="li"
            key={loading ? index : reservation.id}
            size={{ xs: 12, md: 6, lg: 4 }}
          >
            {loading ? (
              <Skeleton variant="rounded" sx={{ height: 120 }} />
            ) : (
              <Reservation reservation={reservation} />
            )}
          </Grid>
        ))}
      </Grid>
      <Grid marginTop={3} justifyContent="center" container>
        <Button onClick={onFetchMore} loading={fetching}>
          Načíst další
        </Button>
      </Grid>
    </>
  );
};
