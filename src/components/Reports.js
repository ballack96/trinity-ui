import React, { useState } from "react";
import { Paper, TextField, Grid, Typography, Button } from "@mui/material";

const Reports = () => {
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

  return (
    <div style={{ display: "flex", height: "100%" }}>
      <Paper
        elevation={3}
        style={{
          padding: "20px",
          flex: 1,
          marginRight: "1s%",
          minHeight: "100%",
        }}>
        <Typography variant="h6">Enter Numeric Values</Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="pH"
            name="ph"
            value={values.ph}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="hardness (mg/L)"
            name="hardness"
            value={values.hardness}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="TDS (ppm)"
            name="solids"
            value={values.solids}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Chloramines (ppm)"
            name="chloramines"
            value={values.chloramines}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Sulfate (mg/L)"
            name="sulfate"
            value={values.sulfate}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Conductivity (μS/cm)"
            name="conductivity"
            value={values.conductivity}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Total Organic Carbon (ppm)"
            name="organic_carbonT"
            value={values.organic_carbonT}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Trihalomethanes (μg/L)"
            name="Trihalomethanes"
            value={values.trihalomethanes}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Turbidity (NTU)"
            name="Trihalomethanes"
            value={values.trihalomethanes}
            onChange={handleChange}
            fullWidth
          />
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
        style={{
          padding: "20px",
          flex: 1,
          marginLeft: "1%",
          minHeight: "100%",
        }}>
        <Typography variant="h6">Other Content</Typography>
        {/* Add content here */}
      </Paper>
    </div>
  );
};

export default Reports;
