import React from "react";
import { Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import CropCard from "../components/CropCard";

const featuredListings = [
  {
    id: 1,
    name: "Tomatoes",
    description: "Fresh organic tomatoes",
    price: "$5/kg",
    quantity: 50,
    mode: "Sale",
    image: "https://via.placeholder.com/300x140?text=Tomatoes",
  },
  {
    id: 2,
    name: "Potatoes",
    description: "Golden potatoes",
    price: "$3/kg",
    quantity: 100,
    mode: "Sale",
    image: "https://via.placeholder.com/300x140?text=Potatoes",
  },
  {
    id: 3,
    name: "Carrots",
    description: "Sweet carrots",
    price: "$4/kg",
    quantity: 70,
    mode: "Barter",
    image: "https://via.placeholder.com/300x140?text=Carrots",
  },
];

const Home = () => {
  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h2" gutterBottom>
        Welcome to Harvest Hub
      </Typography>
      <Typography>
        Connect growers with communities for fair trade, barter, and donations.
      </Typography>
      <Button
        variant="contained"
        component={Link}
        to="/register"
        style={{ marginTop: "16px" }}
      >
        Get Started
      </Button>

      <Typography
        variant="h4"
        style={{ marginTop: "32px", marginBottom: "16px" }}
      >
        Featured Listings
      </Typography>

      <Swiper
        spaceBetween={16}
        slidesPerView={3}
        breakpoints={{ 600: { slidesPerView: 1 } }}
      >
        {featuredListings.map((listing) => (
          <SwiperSlide key={listing.id}>
            <CropCard listing={listing} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Home;
