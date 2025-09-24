import React, { useEffect, useState } from "react";
import { Tabs, Tab, Box, Typography, TextField, Button } from "@mui/material";
import { useAuth } from "../context/AuthContext"; // ✅ useAuth instead of AuthContext
import { useForm } from "react-hook-form";
import axios from "axios";

function TabPanel({ children, value, index }) {
  return value === index && <Box sx={{ p: 3 }}>{children}</Box>;
}

const Profile = () => {
  const { user } = useAuth(); // ✅ FIXED
  const [tabValue, setTabValue] = useState(0);
  const { register, handleSubmit, reset } = useForm({ defaultValues: user });
  const [history, setHistory] = useState([]);

  useEffect(() => {
    reset(user);
    axios
      .get("/api/history")
      .then((res) => setHistory(res.data))
      .catch(console.error);
  }, [user, reset]);

  const onSubmit = async (data) => {
    try {
      await axios.put("/api/profile", data);
      alert("Profile updated!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <Tabs value={tabValue} onChange={(_, newValue) => setTabValue(newValue)}>
        <Tab label="Personal Info" />
        <Tab label="History" />
      </Tabs>

      <TabPanel value={tabValue} index={0}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Name"
            {...register("name")}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Email"
            {...register("email")}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Location"
            {...register("location")}
            fullWidth
            margin="normal"
          />
          <Button type="submit" variant="contained">
            Update Profile
          </Button>
        </form>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <Typography variant="h6">Transaction History</Typography>
        {history.map((item, index) => (
          <Typography key={index}>{item.description}</Typography>
        ))}
      </TabPanel>
    </div>
  );
};

export default Profile;
