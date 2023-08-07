import React, { useState, useEffect } from "react";
import {
  Paper,
  TextField,
  Grid,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";

const Reports = () => {
  const fieldDescriptions = {
    ph: "pH (0 to 14)",
    hardness: "Hardness in mg/L",
    solids: "TDS in ppm",
    chloramines: "Chloramines in ppm",
    sulfate: "Sulfates dissolved in mg/L",
    conductivity: "Electrical conductivity in μS/cm",
    organic_carbon: "TOC in ppm",
    trihalomethanes: "Trihalomethanes in μg/L",
    turbidity: "Turbidity in NTU",
  };

  const [values, setValues] = useState({
    ph: "",
    hardness: "",
    solids: "",
    chloramines: "",
    sulfate: "",
    conductivity: "",
    organic_carbon: "",
    trihalomethanes: "",
    turbidity: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prevValues) => ({ ...prevValues, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Handle form submission logic
    console.log("Form values:", values);
  };

  const [isLoading, setIsLoading] = useState(false);

  // Simulate data loading with a useEffect
  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Simulate a 2-second loading time
  }, []);

  return (
    <div style={{ display: "flex", height: "100%" }}>
      <Paper
        elevation={3}
        style={{ padding: "20px", flex: 1, marginRight: "1%" }}>
        <Typography variant="h6" align="center">
          Enter water qaulity parameters
        </Typography>
        <form onSubmit={handleSubmit}>
          {Object.keys(values).map((fieldName) => (
            <TextField
              key={fieldName}
              label={fieldName}
              name={fieldName}
              value={values[fieldName]}
              onChange={handleChange}
              type="number"
              fullWidth
              margin="dense"
              inputProps={{ step: "any" }}
              placeholder={fieldDescriptions[fieldName]}
            />
          ))}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            style={{ marginTop: "10px" }}>
            Submit
          </Button>
        </form>
      </Paper>
      <Paper
        elevation={3}
        style={{ padding: "20px", flex: 1, marginLeft: "1%" }}>
        <Typography variant="h6" align="center">
          Water quality report
        </Typography>
        {isLoading ? (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backdropFilter: "blur(5px)", // Apply background blur
              zIndex: 1, // Place above other content
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}>
            <CircularProgress />
          </div>
        ) : (
          // Your actual content when not loading
          <div>{/* ... your content */}</div>
        )}
      </Paper>
    </div>
  );
};

export default Reports;
