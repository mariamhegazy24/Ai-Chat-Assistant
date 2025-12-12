
import React, { useState } from "react";
import { Grid, useMediaQuery, Box } from "@chakra-ui/react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Chatpage from "../components/Chatpage";

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile] = useMediaQuery("(max-width: 768px)");

  const handleToggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <Grid
      templateRows="60px 1fr"
      templateColumns={!isMobile && isSidebarOpen ? "280px 1fr" : "1fr"}
      h="100vh"
      bg="gray.50"
      color="gray.800"
      transition="0.3s ease-in-out"
      overflow="hidden"
      border="1px solid lightgray"
      borderRadius="lg"
      shadow="2xl"
      maxW="full-screen"
      margin="0 auto"
    >
      {/* Navbar */}
      <Navbar onToggle={handleToggleSidebar} />

      {/* Desktop Sidebar */}
      {!isMobile && isSidebarOpen && (
        <Box gridColumn="1" gridRow="2 / 3">
          <Sidebar isOpen={true} />
        </Box>
      )}

      {/* Mobile Drawer Sidebar */}
      {isMobile && (
        <Sidebar
          isDrawer
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Chat Page */}
      <Box
        gridColumn={isMobile ? "1 / 2" : isSidebarOpen ? "2 / 3" : "1 / 3"}
      
        
        gridRow="2 / 3"
        overflow="hidden"
      >
        <Chatpage />
      </Box>
    </Grid>
  );
};

export default App;
