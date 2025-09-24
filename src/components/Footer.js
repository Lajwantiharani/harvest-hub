import React from 'react';
import { Typography, Container } from '@mui/material';

const Footer = () => {
  return (
    <Container maxWidth="lg" sx={{ textAlign: 'center', py: 2, borderTop: '1px solid #ddd' }}>
      <Typography variant="body2">&copy; 2025 Harvest Hub. All rights reserved.</Typography>
    </Container>
  );
};

export default Footer;