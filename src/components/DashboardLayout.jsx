import { Box, Flex, useDisclosure } from "@chakra-ui/react";
import React from "react";
import { motion } from "framer-motion";
import Sidenav from "./Sidenav";
import TopNav from "./TopNav";
import SideDrawer from "./SideDrawer";

const DashboardLayout = ({ title, children }) => {
  const { isOpen, onClose, onOpen } = useDisclosure();

  return (
    <Flex minH="100vh" w="100%">
      <Box
        display={{
          base: "none",
          lg: "flex",
        }}
      >
        <Sidenav />
      </Box>
      <SideDrawer isOpen={isOpen} onClose={onClose} />
      <Box flexGrow={1} w="100%">
        <TopNav title={title} onOpen={onOpen} />
        <Box
          overflowX="visible"
          overflowY="auto"
          h={{
            base: "calc(100vh - 80px)",
            md: "calc(100vh - 88px)",
          }}
          mt={{
            base: "4",
            md: "6",
          }}
          px={{
            base: "4",
            md: "6",
          }}
          w="100%"
          maxW="100%"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </Box>
      </Box>
    </Flex>
  );
};

export default DashboardLayout;
