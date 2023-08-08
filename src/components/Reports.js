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
import HourglassDisabledIcon from "@mui/icons-material/HourglassDisabled";
import ClearAllIcon from "@mui/icons-material/ClearAll";

const Reports = ({ pH, DO, EC }) => {
  const fieldDescriptions = {
    ph: "pH (0 to 14)",
    hardness: "Hardness in mg/L",
    solids: "TDS in ppm",
    chloramines: "Chloramines in ppm",
    do: "Dissolved Oxygen in mg/L",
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
    do: "",
    conductivity: "",
    organic_carbon: "",
    trihalomethanes: "",
    turbidity: "",
  });

  const center = [40.044437, -76.506229]; // Specify your map center

  const [centerCoordinates, setCenterCoordinates] = useState(center);
  const [manualLatitude, setManualLatitude] = useState("");
  const [manualLongitude, setManualLongitude] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [prediction, setPrediction] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === "manualLatitude") {
      setManualLatitude(value);
    } else if (name === "manualLongitude") {
      setManualLongitude(value);
    } else {
      setValues((prevValues) => ({ ...prevValues, [name]: value }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("CHECK THIS OUT +====>>", values);
    // Prepare the data payload
    const data = {
      ph: parseFloat(values.ph),
      solids: parseFloat(values.do),
      conductivity: parseFloat(values.conductivity),
    };

    // Configure headers
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    // Create the request options
    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(data),
      redirect: "follow",
    };

    // Make the API call
    fetch("http://127.0.0.1:5000/predict", requestOptions)
      .then((response) => response.text())
      .then((result) => {
        setPrediction(result.predictions);
        // Handle the result as needed, e.g., update state or show a message
      })
      .catch((error) => {
        console.log("error", error);
        // Handle errors, e.g., show an error message
      });
  };

  // Simulate data loading with a useEffect
  useEffect(() => {
    setIsLoading(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ latitude, longitude });
          setCenterCoordinates([latitude, longitude]);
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

  useEffect(() => {
    if (userLocation) {
      setCenterCoordinates([userLocation.latitude, userLocation.longitude]);
    } else if (manualLatitude && manualLongitude) {
      setCenterCoordinates([
        parseFloat(manualLatitude),
        parseFloat(manualLongitude),
      ]);
    }
  }, [userLocation, manualLatitude, manualLongitude]);

  useEffect(() => {
    setValues((prevValues) => ({
      ...prevValues,
      ph: 7.99,
      do: 3.03,
      conductivity: 164,
    }));
    setManualLatitude("40.044437"); // Replace with your desired latitude
    setManualLongitude("-76.506229");
  }, [pH, DO, EC]);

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
              center={centerCoordinates} // Use the calculated center coordinates
              zoom={13}
              style={{ width: "100%", height: "100%" }}>
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <Marker position={center} />
              {userLocation && (
                <Marker
                  position={[userLocation.latitude, userLocation.longitude]}
                />
              )}
              {manualLatitude && manualLongitude && (
                <Marker
                  position={[
                    parseFloat(manualLatitude),
                    parseFloat(manualLongitude),
                  ]}
                />
              )}
            </MapContainer>
            <div style={{ marginTop: "10px" }}>
              <TextField
                label="Latitude"
                value={manualLatitude}
                onChange={(e) => setManualLatitude(e.target.value)}
                fullWidth
                margin="dense"
                type="number"
                inputProps={{ step: "any" }}
              />
              <TextField
                label="Longitude"
                value={manualLongitude}
                onChange={(e) => setManualLongitude(e.target.value)}
                fullWidth
                margin="dense"
                type="number"
                inputProps={{ step: "any" }}
              />
            </div>
            <br></br>
            <Typography
              variant="subtitle1"
              align="center"
              style={{ color: "red" }}>
              Note: This is a preliminary model:
            </Typography>
            {prediction === 0 ? (
              <Typography variant="body1" color="error">
                It fails
              </Typography>
            ) : prediction === 1 ? (
              <Typography variant="body1" color="success">
                It passes
              </Typography>
            ) : null}
          </div>
        )}
      </Paper>
    </div>
  );
};

export default Reports;
