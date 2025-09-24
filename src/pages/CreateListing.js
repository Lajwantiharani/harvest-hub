import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  TextField,
  Button,
  Typography,
  Stepper,
  Step,
  StepLabel,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import QRGenerator from '../components/QRGenerator';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const steps = ['Crop Details', 'Pricing', 'Location & QR'];

const CreateListing = () => {
  const { register, handleSubmit } = useForm();
  const [activeStep, setActiveStep] = useState(0);
  const [qrValue, setQrValue] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      // ✅ prepare FormData to handle file upload
      const formData = new FormData();
      Object.keys(data).forEach((key) => {
        if (key === 'image' && data.image[0]) {
          formData.append('image', data.image[0]);
        } else {
          formData.append(key, data[key]);
        }
      });

      const res = await axios.post('/api/listings', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      // ✅ fixed syntax error by using backticks
      setQrValue(`https://harvesthub.com/verify/${res.data.id}`);

      if (activeStep === steps.length - 1) {
        navigate('/dashboard');
      } else {
        setActiveStep(activeStep + 1);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <>
            <TextField
              label="Crop Name"
              {...register('name', { required: true })}
              fullWidth
              margin="normal"
            />
            <TextField
              label="Quantity (kg)"
              type="number"
              {...register('quantity', { required: true })}
              fullWidth
              margin="normal"
            />
            <TextField
              label="Availability Date"
              type="date"
              {...register('availability', { required: true })}
              fullWidth
              margin="normal"
              InputLabelProps={{ shrink: true }}
            />
            <input type="file" accept="image/*" {...register('image')} />
          </>
        );
      case 1:
        return (
          <>
            <TextField
              label="Price ($)"
              type="number"
              {...register('price')}
              fullWidth
              margin="normal"
            />
            <FormControlLabel
              control={<Checkbox {...register('barter')} />}
              label="Enable Barter"
            />
            <FormControlLabel
              control={<Checkbox {...register('donate')} />}
              label="Donate"
            />
          </>
        );
      case 2:
        return (
          <>
            <TextField
              label="Location"
              {...register('location', { required: true })}
              fullWidth
              margin="normal"
            />
            <Typography>QR Code for Verification</Typography>
            {qrValue && <QRGenerator value={qrValue} />}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {getStepContent(activeStep)}

      <Button type="submit" variant="contained" sx={{ mt: 2 }}>
        {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
      </Button>
    </form>
  );
};

export default CreateListing;