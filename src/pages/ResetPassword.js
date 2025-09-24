import React from 'react';
import { useForm } from 'react-hook-form';
import { TextField, Button, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ResetPassword = () => {
  const { token } = useParams();
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post(`/api/reset-password/${token}`, data);
      alert('Password reset!');
    } catch (err) {
      console.error(err);
      alert('Something went wrong, please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Typography variant="h4" gutterBottom>
        Reset Password
      </Typography>
      <TextField
        label="New Password"
        type="password"
        {...register('password', { required: true })}
        fullWidth
        margin="normal"
      />
      <Button type="submit" variant="contained" color="primary">
        Reset
      </Button>
    </form>
  );
};

export default ResetPassword;