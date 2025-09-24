import React from 'react';
import { useForm } from 'react-hook-form';
import { TextField, Button, Typography } from '@mui/material';
import axios from 'axios';

const ForgotPassword = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post('/api/forgot-password', data);
      alert('Reset link sent to your email!');
    } catch (err) {
      console.error(err);
      alert('Error sending reset link.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Typography variant="h4">Forgot Password</Typography>
      <TextField label="Email" {...register('email', { required: true })} error={!!errors.email} fullWidth margin="normal" />
      <Button type="submit" variant="contained" fullWidth>Send Reset Link</Button>
    </form>
  );
};

export default ForgotPassword;