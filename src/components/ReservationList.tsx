import { FC } from "react";
import { ReservationFragment } from "../types/__generated__/graphql";
import { Reservation } from "./Reservation";

type ReservationListProps = {
  data?: ReservationFragment[] | null;
  onFetchMore: () => void;
};

export const ReservationList: FC<ReservationListProps> = ({
  data,
  onFetchMore,
}) => {
  return (
    <>
      <ul>
        {data?.map((reservation) => (
          <li key={reservation.id}>
            <Reservation reservation={reservation} />
          </li>
        ))}
      </ul>
      <button onClick={onFetchMore}>Načíst další</button>
    </>
  );
};
