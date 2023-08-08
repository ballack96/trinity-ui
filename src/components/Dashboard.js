import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Paper,
  BottomNavigation,
  BottomNavigationAction,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DrawerComponent from "./Drawer";
import LineChartComponent from "./LineChartComponent";
import DashboardIcon from "@mui/icons-material/Dashboard";
import Reports from "./Reports";
import ReportIcon from "@mui/icons-material/Report";
import DeviceHubIcon from "@mui/icons-material/DeviceHub";
import LineChart from "./LineChart";

const Dashboard = () => {
  //API source:

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState("dashboard");
  const [phData, setPhData] = useState([]);
  const [doData, setDoData] = useState([]);
  const [ecData, setEcData] = useState([]);

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  // Fetch data from the URL for a specific sensor type
  const fetchData = async (sensorType, setDataFunction) => {
    try {
      const response = await fetch(
        `http://127.0.0.1:5000/last_n_values?sensor_type=${sensorType}`
      );
      const data = await response.json();
      setDataFunction(data);
    } catch (error) {
      console.error(`Error fetching ${sensorType} data:`, error);
    }
  };

  useEffect(() => {
    // Fetch pH data
    fetch("http://127.0.0.1:5000/last_n_values?sensor_type=pH")
      .then((response) => response.json())
      .then((data) => setPhData(data.last_n_values));

    // Fetch DO data
    fetch("http://127.0.0.1:5000/last_n_values?sensor_type=DO")
      .then((response) => response.json())
      .then((data) => setDoData(data.last_n_values));

    // Fetch EC data
    fetch("http://127.0.0.1:5000/last_n_values?sensor_type=EC")
      .then((response) => response.json())
      .then((data) => setEcData(data.last_n_values));
  }, []);

  const renderContent = () => {
    switch (selectedTab) {
      case "dashboard":
        return (
          <div>
            {/* Render your Dashboard content here */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
                padding: "20px", // Add equidistant padding
                justifyContent: "center", // Center horizontally
                alignItems: "center", // Center vertically
              }}>
              <div>
                <Paper elevation={3} style={{ padding: "16px" }}>
                  <Typography variant="h6">pH</Typography>
                  <div style={{ marginTop: "16px" }}>
                    <LineChartComponent
                      data={phData}
                      dataKey="lastReading"
                      yAxisLabel="pH"
                    />
                  </div>
                </Paper>
              </div>
              <div>
                <Paper elevation={3} style={{ padding: "16px" }}>
                  <Typography variant="h6">Dissolved Oxygen(mg/L)</Typography>
                  <div style={{ marginTop: "16px" }}>
                    <LineChartComponent
                      data={doData}
                      dataKey="lastReading"
                      yAxisLabel="DO"
                    />
                  </div>
                </Paper>
              </div>
              <div>
                <Paper elevation={3} style={{ padding: "16px" }}>
                  <Typography variant="h6">
                    Electrical Conductivity(μS)
                  </Typography>
                  <div style={{ marginTop: "16px" }}>
                    <LineChartComponent
                      data={ecData}
                      dataKey="lastReading"
                      yAxisLabel="DO"
                    />
                  </div>
                </Paper>
              </div>
              <div>
                <Paper elevation={3} style={{ padding: "16px" }}>
                  <Typography variant="h6">TDS (ppm)</Typography>
                  <div style={{ marginTop: "16px" }}>
                    <Typography variant="subtitle1">
                      This is a work in progress
                    </Typography>
                    <Typography variant="subtitle1">
                      Will be added in next release
                    </Typography>
                  </div>
                </Paper>
              </div>
            </div>
          </div>
        );
      case "reports":
        return (
          <div
            style={{
              display: "flex",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
              padding: "20px", // Add equidistant padding
              justifyContent: "center", // Center horizontally
              alignItems: "center", // Center vertically
            }}>
            <Reports pH={phData} DO={doData} EC={ecData} />
          </div>
        );
      case "device":
        return (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
              padding: "20px", // Add equidistant padding
              justifyContent: "center", // Center horizontally
              alignItems: "center", // Center vertically
            }}>
            {/* Render your Settings content here */}
            <Typography variant="h6">Settings Content</Typography>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={handleDrawerToggle}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6">Trinity Dashboard</Typography>
        </Toolbar>
      </AppBar>
      <DrawerComponent open={drawerOpen} onClose={handleDrawerToggle} />
      {renderContent()}
      <BottomNavigation
        value={selectedTab}
        onChange={handleTabChange}
        showLabels
        style={{ position: "fixed", bottom: 0, width: "100%" }}>
        <BottomNavigationAction
          label="Dashboard"
          value="dashboard"
          icon={<DashboardIcon />}
        />
        <BottomNavigationAction
          label="Reports"
          value="reports"
          icon={<ReportIcon />}
        />
        <BottomNavigationAction
          label="Device"
          value="device"
          icon={<DeviceHubIcon />}
        />
      </BottomNavigation>
    </div>
  );
};

export default Dashboard;
