import React, { useEffect, useState } from 'react';
import { Grid, TextField } from '@mui/material';
import CropCard from '../components/CropCard';
import axios from 'axios';

const BrowseListings = () => {
  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    axios.get('/api/listings', { params: { search } })
      .then(res => setListings(res.data))
      .catch(console.error);
  }, [search]);

  return (
    <div>
      <TextField label="Search Crops" value={search} onChange={(e) => setSearch(e.target.value)} fullWidth margin="normal" />
      <Grid container spacing={2}>
        {listings.map((listing) => (
          <Grid item xs={12} sm={6} md={4} key={listing.id}>
            <CropCard listing={listing} />
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default BrowseListings;