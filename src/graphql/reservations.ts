import { TypedDocumentNode, gql } from "@apollo/client";
import {
  GetCalendarQuery,
  GetCalendarQueryVariables
} from "../types/__generated__/graphql";

export const GET_RESERVATIONS: TypedDocumentNode<GetCalendarQuery, GetCalendarQueryVariables> = gql`
  query GetCalendar(
    $where: CalendarWhereInput!
    $orderBy: [CalendarOrderByInput!]
    $includeUpcoming: Boolean = true
    $upcomingSkip: Int
    $upcomingTake: Int = 5
    $includePast: Boolean = true
    $pastSkip: Int
    $pastTake: Int = 5
  ) {
    upcoming: listCalendars(
      where: { AND: [$where, { state: { equals: Open } }, { from: { isNull: false } }] }
      orderBy: $orderBy
      skip: $upcomingSkip
      take: $upcomingTake
    ) @include(if: $includeUpcoming) {
      ...Reservation
    }
    past: listCalendars(
      where: { AND: [$where, { NOT: [{ state: { equals: Open } }, { state: { equals: Canceled } }] }, { from: { isNull: false } }] }
      orderBy: $orderBy
      skip: $pastSkip
      take: $pastTake
    ) @include(if: $includePast) {
      ...Reservation
    }
  }
  fragment Reservation on Calendar {
    id
    from
    state
    carts {
      id
      item {
        picture {
          secret
        }
        name
        duration
        priceVat
      }
    }
    shop {
      name
      address {
        city
        street
      }
      phone
    }
    subject {
      alias
      microsite {
        logo {
          secret
        }
      }
    }
  }
`;
