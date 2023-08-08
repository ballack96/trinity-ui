import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";

const DrawerComponent = ({ open, onClose }) => {
  // Set the desired width for the drawer
  const drawerWidth = 300;

  return (
    <Drawer
      open={open}
      onClose={onClose}
      variant="temporary"
      PaperProps={{ style: { width: drawerWidth } }}>
      {/* <List>
        <ListItem button>
          <ListItemIcon>
            <InboxIcon />
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItem>
        <ListItem button>
          <ListItemIcon>
            <MailIcon />
          </ListItemIcon>
          <ListItemText primary="Reports" />
        </ListItem>
        <ListItem button>
          <ListItemIcon>
            <MailIcon />
          </ListItemIcon>
          <ListItemText primary="Settings" />
        </ListItem>
      </List> */}
      <Typography variant="subtitle1">This is a work in progress</Typography>
      <Typography variant="subtitle1">Will be added in next release</Typography>
    </Drawer>
  );
};

export default DrawerComponent;
