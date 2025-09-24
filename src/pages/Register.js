import React from "react";
import { useForm } from "react-hook-form";
import {
  TextField,
  Button,
  Typography,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

console.log("React instance (Register):", React);

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { register: authRegister } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await authRegister(data); // Pass the entire data object
      navigate("/dashboard");
    } catch (err) {
      console.error("Registration error:", err);
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Typography variant="h4" gutterBottom>
          Register
        </Typography>
        <TextField
          label="Name"
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Name must be at least 2 characters",
            },
          })}
          error={!!errors.name}
          helperText={errors.name?.message}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Invalid email address",
            },
          })}
          error={!!errors.email}
          helperText={errors.email?.message}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Password"
          type="password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
          error={!!errors.password}
          helperText={errors.password?.message}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Location"
          {...register("location", {
            required: "Location is required",
            minLength: {
              value: 2,
              message: "Location must be at least 2 characters",
            },
          })}
          error={!!errors.location}
          helperText={errors.location?.message}
          fullWidth
          margin="normal"
        />
        <RadioGroup
          row
          {...register("role", { required: "Role is required" })}
          style={{ margin: "16px 0" }}
        >
          <FormControlLabel value="grower" control={<Radio />} label="Grower" />
          <FormControlLabel value="buyer" control={<Radio />} label="Buyer" />
          <FormControlLabel value="ngo" control={<Radio />} label="NGO" />
        </RadioGroup>
        {errors.role && (
          <Typography color="error" variant="body2">
            {errors.role.message}
          </Typography>
        )}
        <Button
          type="submit"
          variant="contained"
          fullWidth
          style={{ marginTop: "16px" }}
        >
          Register
        </Button>
        <Typography style={{ marginTop: "16px" }}>
          <Link to="/login">Already have an account?</Link>
        </Typography>
      </form>
    </div>
  );
};

export default Register;
