import Button from "@mui/material/Button";
import { NetworkStatus, useQuery } from "@apollo/client";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { createFileRoute } from "@tanstack/react-router";
import { ReservationList } from "../components/ReservationList";
import { GET_RESERVATIONS } from "../graphql/reservations";
import { OrderByArg } from "../types/__generated__/graphql";

import classes from "../styles/reservations.module.scss";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { data, loading, error, fetchMore, refetch, networkStatus } = useQuery(
    GET_RESERVATIONS,
    {
      variables: {
        where: {
          customers: {
            every: { id: { equals: process.env.REACT_APP_CUSTOMER_ID } },
          },
          from: { isNull: false },
        },
        orderBy: [
          {
            state: OrderByArg.Asc,
          },
          {
            from: OrderByArg.Asc,
          },
        ],
      },
    }
  );

  const handleFetchMoreUpcoming = () => {
    fetchMore({
      variables: {
        upcomingSkip: data?.upcoming?.length,
        includePast: false,
      },
    });
  };

  const handleFetchMorePast = () => {
    fetchMore({
      variables: {
        pastSkip: data?.past?.length,
        includeUpcoming: false,
      },
    });
  };

  return (
    <>
      <Typography variant="h1">Moje rezervace</Typography>
      {loading && (
        <Grid component="ul" rowGap={1.5} container direction="column">
          {Array.from({ length: 5 }).map((_, index) => (
            <li key={index}>
              <Skeleton variant="rounded" sx={{ height: 120 }} />
            </li>
          ))}
        </Grid>
      )}
      {!loading && error && (
        <div>
          <p>Nepodařilo se načíst rezervace. Zkuste to prosím znovu</p>
          <Button onClick={() => refetch()} loading={networkStatus === NetworkStatus.refetch}>Načíst rezervace</Button>
        </div>
      )}
      {!loading && !error && !data?.upcoming?.length && (
        <p>Nemáte žádné aktivní rezervace</p>
      )}
      {!loading && !error && (
        <ReservationList
          data={data?.upcoming}
          onFetchMore={handleFetchMoreUpcoming}
          loading={networkStatus === NetworkStatus.fetchMore}
        />
      )}
      {!loading && data?.past?.length && (
        <div className={classes.pastEvents}>
          <Typography variant="h1">Objednejte se znovu</Typography>
          <ReservationList
            data={data?.past}
            onFetchMore={handleFetchMorePast}
          />
        </div>
      )}
    </>
  );
}
