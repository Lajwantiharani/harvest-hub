import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Typography, Button, Grid } from "@mui/material";
import QRGenerator from "../components/QRGenerator";
import axios from "axios";

const ListingDetails = () => {
  const { id } = useParams();
  const [listing, setListing] = useState(null);

  useEffect(() => {
    axios
      .get(`/api/listings/${id}`) // ✅ FIXED (backticks, not regex)
      .then((res) => setListing(res.data))
      .catch(console.error);
  }, [id]);

  if (!listing) return <div>Loading...</div>;

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={6}>
        <img src={listing.image} alt={listing.name} style={{ width: "100%" }} />
      </Grid>
      <Grid item xs={12} md={6}>
        <Typography variant="h4">{listing.name}</Typography>
        <Typography>Quantity: {listing.quantity} kg</Typography>
        <Typography>Price: ${listing.price}</Typography>
        <Button variant="contained">Buy Now</Button>
        <Button variant="outlined">Propose Barter</Button>
        {listing.donate && <Button>Claim Donation</Button>}
        <QRGenerator value={`https://harvesthub.com/verify/${id}`} />
      </Grid>
    </Grid>
  );
};

export default ListingDetails;
