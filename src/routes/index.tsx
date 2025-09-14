import { useQuery } from "@apollo/client";
import { createFileRoute } from "@tanstack/react-router";
import { ReservationList } from "../components/ReservationList";
import { GET_RESERVATIONS } from "../graphql/reservations";
import { OrderByArg } from "../types/__generated__/graphql";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { data, loading, error, fetchMore, refetch } = useQuery(
    GET_RESERVATIONS,
    {
      variables: {
        where: {
          customers: {
            every: { id: { equals: process.env.REACT_APP_CUSTOMER_ID } },
          },
        },
        orderBy: [
          {
            state: OrderByArg.Asc,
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
      <h1>Moje rezervace</h1>
      {loading && <p>Načítám...</p>}
      {!loading && error && (
        <div>
          <p>Nepodařilo se načíst rezervace. Zkuste to prosím znovu</p>
          <button onClick={() => refetch()}>Načíst rezervace</button>
        </div>
      )}
      {!loading && !error && !data?.upcoming?.length && (
        <p>Nemáte žádné aktivní rezervace</p>
      )}
      {!loading && !error && (
        <ReservationList
          data={data?.upcoming}
          onFetchMore={handleFetchMoreUpcoming}
        />
      )}
      {!loading && data?.past?.length && (
        <>
          <h1>Objednejte se znovu</h1>
          <ReservationList
            data={data?.past}
            onFetchMore={handleFetchMorePast}
          />
        </>
      )}
    </>
  );
}
