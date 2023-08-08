import React, { useState, useEffect } from "react";
import {
  Paper,
  TextField,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css"; // Import Leaflet CSS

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

  const center = [51.505, -0.09]; // Specify your map center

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
  const [userLocation, setUserLocation] = useState(null);

  // Simulate data loading with a useEffect
  useEffect(() => {
    setIsLoading(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ latitude, longitude });
          setIsLoading(false);
        },
        (error) => {
          console.error("Error getting user location:", error);
          setIsLoading(false);
        }
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
      setIsLoading(false);
    }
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
          <div style={{ width: "100%", height: "50%" }}>
            <MapContainer
              center={center}
              zoom={13}
              style={{ width: "100%", height: "100%" }}>
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <Marker position={center} />
            </MapContainer>
          </div>
        )}
      </Paper>
    </div>
  );
};

export default Reports;
