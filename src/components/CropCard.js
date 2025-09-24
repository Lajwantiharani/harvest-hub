import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";

const CropCard = ({ listing }) => {
  if (!listing) {
    return null; // Or a fallback UI
  }

  return (
    <Card style={{ maxWidth: 300, margin: "auto" }}>
      <CardMedia
        component="img"
        height="140"
        image={
          listing.image || "https://via.placeholder.com/300x140?text=No+Image"
        }
        alt={listing.name || "No Name"}
      />
      <CardContent>
        <Typography variant="h6">{listing.name || "Unnamed Crop"}</Typography>
        <Typography variant="body2" color="textSecondary">
          {listing.description || "No description available"}
        </Typography>
        <Typography variant="body1" style={{ marginTop: "8px" }}>
          {listing.price || "N/A"} - {listing.quantity || 0}kg
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Mode: {listing.mode || "N/A"}
        </Typography>
      </CardContent>
      <Button
        component={Link}
        to={`/listings/${listing.id || ""}`}
        variant="contained"
        style={{ margin: "8px" }}
        fullWidth
      >
        View
      </Button>
    </Card>
  );
};

export default CropCard;
