import { NetworkStatus, useQuery } from "@apollo/client";
import Button from "@mui/material/Button";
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
          carts: {
            some: {},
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
      {loading && <ReservationList loading />}
      {!loading && error && (
        <div>
          <p>Nepodařilo se načíst rezervace. Zkuste to prosím znovu</p>
          <Button
            onClick={() => refetch()}
            loading={networkStatus === NetworkStatus.refetch}
          >
            Načíst rezervace
          </Button>
        </div>
      )}
      {!loading && !error && !data?.upcoming?.length && (
        <p>Nemáte žádné aktivní rezervace</p>
      )}
      {!loading && !error && (
        <ReservationList
          data={data?.upcoming}
          onFetchMore={handleFetchMoreUpcoming}
          fetching={networkStatus === NetworkStatus.fetchMore}
        />
      )}
      {!loading && (data?.past?.length ?? 0) > 0 && (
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
