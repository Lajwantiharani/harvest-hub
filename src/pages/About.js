import React from "react";
import {
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const About = () => {
  return (
    <div>
      <Typography variant="h4">About Harvest Hub</Typography>
      <Typography sx={{ mt: 2 }}>
        Platform for community crop sharing and fair pricing.
      </Typography>
      <Accordion sx={{ mt: 2 }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>How does fair pricing work?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          Calculated based on market data (via backend).
        </AccordionDetails>
      </Accordion>
      {/* Add more FAQs */}
    </div>
  );
};

export default About;
