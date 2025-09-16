import BrokenImageIcon from "@mui/icons-material/BrokenImage";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Menu from "@mui/material/Menu";
import Skeleton from "@mui/material/Skeleton";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import { format } from "date-fns";
import { FC, MouseEvent, useRef, useState } from "react";
import { v4 as uuid } from "uuid";
import { useQuery as useRestQuery } from "@tanstack/react-query";

import { ReservationFragment } from "../types/__generated__/graphql";

import { REGISTRATION_FORM_URL_ALIAS_VARIABLE } from "../constants";
import classes from "./Reservation.module.scss";

type ReservationProps = {
  reservation: ReservationFragment;
};

export const Reservation: FC<ReservationProps> = ({
  reservation: { from, shop, carts, subject },
}) => {
  const menuId = useRef(uuid());
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNewReservation = () => {
    handleClose();
    if (!subject?.alias) return;
    window.open(
      process.env.REACT_APP_RESERVATION_FORM_URL_PATTERN.replace(
        REGISTRATION_FORM_URL_ALIAS_VARIABLE,
        subject.alias
      )
    );
  };

  const imgSecret =
    carts[0]?.item?.picture?.secret ?? subject?.microsite?.logo?.secret;

  const { data: imgUrl, isLoading } = useRestQuery({
    queryKey: ["logo", imgSecret],
    queryFn: () =>
      fetch(`${process.env.REACT_APP_IMG_URL_PREFIX}${imgSecret}`)
        .then((res) => res.text())
        .then((text) => text),
    enabled: !!imgSecret,
  });

  return (
    <Card>
      <CardContent className={classes.layout}>
        <div className={classes.logoWrapper}>
          {(!imgSecret || (!isLoading && !imgUrl)) && <BrokenImageIcon />}
          {imgSecret && isLoading && <Skeleton variant="rounded" />}
          {imgSecret && imgUrl && (
            <img src={imgUrl} alt="Logo podniku" className={classes.logo} />
          )}
        </div>
        <Grid rowGap={1} container direction="column">
          <div>
            <Typography variant="h2" className={classes.heading}>
              {shop?.name}
            </Typography>
            <div className={classes.description}>
              <span itemScope itemType="https://schema.org/LocalBusiness">
                {(shop?.address?.street?.trim() || shop?.address?.city) && (
                  <>
                    <span
                      itemProp="address"
                      itemScope
                      itemType="https://schema.org/PostalAddress"
                    >
                      {shop?.address?.street?.trim() && (
                        <>
                          <span itemProp="streetAddress">
                            {shop.address.street.trim()}
                          </span>
                          ,{" "}
                        </>
                      )}
                      <span itemProp="addressLocality">
                        {shop?.address?.city}
                      </span>
                    </span>
                    <br />
                  </>
                )}
                tel <span itemProp="telephone">{shop?.phone}</span>
              </span>
            </div>
          </div>
          {carts.length > 0 && (
            <ul className={classes.itemList}>
              {carts.map(({ id, item }) => {
                const name = item?.name ?? "";
                const duration = item?.duration ?? "";
                const dateTime = (from ?? undefined) as string;
                return (
                  <li key={id} className={classes.item}>
                    <span className={classes.itemName}>{name}</span>
                    {dateTime && <span>{format(dateTime, "d.M.y H:mm")}</span>}
                    <span className={classes.description}>
                      {duration} minut, {item?.priceVat} Kč
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
          <Grid className={classes.buttonWrapper}>
            <Button variant="contained">Trasa</Button>
            <Button variant="contained">Zavolat</Button>
            <Button
              variant="contained"
              aria-controls={menuId.current}
              aria-haspopup="true"
              onClick={handleMenu}
            >
              ...
            </Button>
          </Grid>
          <Menu
            id={menuId.current}
            anchorEl={anchorEl}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            keepMounted
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem
              onClick={subject?.alias ? handleNewReservation : () => {}}
              disabled={!subject?.alias}
            >
              Vytvořit další rezervaci
            </MenuItem>
            <MenuItem onClick={handleClose}>Přidat do kalendáře</MenuItem>
            <MenuItem onClick={handleClose}>Přidat do kontaktů</MenuItem>
          </Menu>
        </Grid>
      </CardContent>
    </Card>
  );
};
