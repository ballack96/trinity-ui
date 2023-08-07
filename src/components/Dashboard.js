import React, { useState } from "react";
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
import SettingsIcon from "@mui/icons-material/Settings";
import DeviceHubIcon from "@mui/icons-material/DeviceHub";

const Dashboard = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState("dashboard");

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  const data = [
    { name: "Jan", uv: 4000, pv: 2400, amt: 2400 },
    { name: "Feb", uv: 3000, pv: 1398, amt: 2210 },
    { name: "Mar", uv: 2000, pv: 9800, amt: 2290 },
    { name: "Apr", uv: 2780, pv: 3908, amt: 2000 },
    { name: "May", uv: 1890, pv: 4800, amt: 2181 },
    { name: "Jun", uv: 2390, pv: 3800, amt: 2500 },
    { name: "Jul", uv: 3490, pv: 4300, amt: 2100 },
  ];

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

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
                      data={data}
                      dataKey1="pv"
                      dataKey2="uv"
                    />
                  </div>
                </Paper>
              </div>
              <div>
                <Paper elevation={3} style={{ padding: "16px" }}>
                  <Typography variant="h6">Dissolved Oxygen(mg/L)</Typography>
                  <div style={{ marginTop: "16px" }}>
                    <LineChartComponent
                      data={data}
                      dataKey1="pv"
                      dataKey2="amt"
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
                      data={data}
                      dataKey1="uv"
                      dataKey2="amt"
                    />
                  </div>
                </Paper>
              </div>
              <div>
                <Paper elevation={3} style={{ padding: "16px" }}>
                  <Typography variant="h6">Chart 4</Typography>
                  <div style={{ marginTop: "16px" }}>
                    <LineChartComponent
                      data={data}
                      dataKey1="amt"
                      dataKey2="uv"
                    />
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
            <Reports />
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
          <Typography variant="h6">Dashboard</Typography>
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
