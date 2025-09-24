import React from "react";
import { Typography, Button } from "@mui/material";
{
  /* Add this */
}

const Checkout = () => {
  return (
    <div>
      <Typography variant="h4">Checkout</Typography>
      {/* Cart summary, address form, payment button */}
      <Button variant="contained">Pay Now (Placeholder)</Button>
    </div>
  );
};

export default Checkout;
