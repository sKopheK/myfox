import { FC } from "react";
import { ReservationFragment } from "../types/__generated__/graphql";

type ReservationProps = {
  reservation: ReservationFragment;
};

export const Reservation: FC<ReservationProps> = ({
  reservation: { shop },
}) => {
  return (
    <>
      <h2>{shop?.name}</h2>
      <p>
        {shop?.address?.street}, {shop?.address?.city}
      </p>
      <p>tel {shop?.phone}</p>
    </>
  );
};
