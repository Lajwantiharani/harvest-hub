import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useAuth } from "../context/AuthContext"; // ✅ useAuth instead of AuthContext

const Navbar = () => {
  const { user, logout } = useAuth(); // ✅ FIXED
  const navigate = useNavigate();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{ flexGrow: 1, textDecoration: "none", color: "inherit" }}
        >
          Harvest Hub
        </Typography>
        <Button color="inherit" component={Link} to="/listings">
          Browse
        </Button>
        <Button color="inherit" component={Link} to="/barter">
          Barter
        </Button>
        <Button color="inherit" component={Link} to="/donations">
          Donations
        </Button>
        <Button color="inherit" component={Link} to="/about">
          About
        </Button>
        {user ? (
          <>
            <Button color="inherit" component={Link} to="/dashboard">
              Dashboard
            </Button>
            <IconButton color="inherit" component={Link} to="/notifications">
              <Badge badgeContent={0} color="secondary">
                <NotificationsIcon />
              </Badge>
            </IconButton>
            <Button color="inherit" component={Link} to="/profile">
              Profile
            </Button>
            <Button
              color="inherit"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              Logout
            </Button>
          </>
        ) : (
          <>
            <Button color="inherit" component={Link} to="/login">
              Login
            </Button>
            <Button color="inherit" component={Link} to="/register">
              Register
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
