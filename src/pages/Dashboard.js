import React, { useEffect, useState } from "react";
import { Typography, Grid, Card, CardContent } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import axios from "axios";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({});

  useEffect(() => {
    axios
      .get("/api/stats")
      .then((res) => setStats(res.data))
      .catch(console.error);
  }, []);

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Dashboard - Welcome, {user.name}
      </Typography>

      <Grid container spacing={2} sx={{ mt: 2 }}>
        {user.role === "grower" && (
          <Grid item xs={12} sm={4}>
            <Card>
              <CardContent>
                <Typography>
                  <Link to="/listings/create">Create New Listing</Link>
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        )}

        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Platform Stats</Typography>
              <Typography>Listings: {stats.listings || 0}</Typography>
              <Typography>Donations: {stats.donations || 0}</Typography>
              <Typography>Barters: {stats.barters || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </div>
  );
};

export default Dashboard;
