// ../pages/MyProfile/MyProfile.js

import {
  Avatar,
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import { useState } from "react";
import MyOrders from "../../components/MyOrders/MyOrders";
import Information from "../../components/Information/Information";

function MyProfile() {
  const items = ["My profile", "Order History", "Change password"];
  const [selectedIndex, setSelectedIndex] = useState(0);

  const renderContent = () => {
    switch (selectedIndex) {
      case 0:
        return <Information />;
      case 1:
        return <MyOrders />;
      case 2:
        return <Typography>Thay đổi mật khẩu</Typography>;
    }
  };
  return (
    <Box sx={{ display: "flex", height: "80vh" }}>
      <Box
        sx={{
          flex: 1,
          maxWidth: { xs: "100%", sm: "250px" },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pt: 2,
          width: "100%",
          borderColor: "divider",
          borderRight: 1,
          mt: 2,
        }}
      >
        <Avatar
          src="/assets/icon/Icon.png"
          alt="User Avatar"
          sx={{
            width: { xs: 60, sm: 80 }, // Kích thước responsive
            height: { xs: 60, sm: 80 },
            mb: 2,
          }}
        />
        <List sx={{ flexGrow: 0, overflowY: "visible" }}>
          {items.map((text, index) => (
            <ListItemButton
              key={text}
              selected={selectedIndex === index}
              onClick={() => setSelectedIndex(index)}
              sx={{ py: 1 }}
            >
              <ListItemText primary={text} />
            </ListItemButton>
          ))}
        </List>
      </Box>
      {/* <Divider orientation="vertical" sx={{ width: "2px", height: "80vh" }} /> */}
      <Box
        component="main"
        sx={{
          flex: 3,
          p: 3,
          maxHeight: "100%",
          overflowY: "auto",
        }}
      >
        {renderContent()}
      </Box>
    </Box>
  );
}

export default MyProfile;
