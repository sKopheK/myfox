import { TypedDocumentNode, gql } from "@apollo/client";
import {
  GetCalendarQuery,
  GetCalendarQueryVariables
} from "../types/__generated__/graphql";

// Define our own query types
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
      where: { AND: [$where, { state: { equals: Open } }] }
      orderBy: $orderBy
      skip: $upcomingSkip
      take: $upcomingTake
    ) @include(if: $includeUpcoming) {
      ...Reservation
    }
    past: listCalendars(
      where: { AND: [$where, { NOT: [{ state: { equals: Open } }] }] }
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
      item {
        picture {
          id
          secret
        }
      }
    }
    shop {
      name
      address {
        city
        street
        latitude
        longitude
      }
      phone
    }
    subject {
      microsite {
        logo {
          id
          secret
        }
      }
    }
  }
`;
