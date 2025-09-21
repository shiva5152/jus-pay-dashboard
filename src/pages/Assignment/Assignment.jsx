import React from "react";
import {
  Box,
  Flex,
  Text,
  Heading,
  Container,
  VStack,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

const Assignment = () => {
  return (
    <Box
      minH="100vh"
      position="relative"
      overflow="hidden"
    >
      {/* Background Grid Pattern */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        opacity="0.15"
        backgroundImage="url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMjUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiIC8+PC9zdmc+')"
        backgroundSize="40px 40px"
        pointerEvents="none"
      />

      {/* Purple Gradient Overlay - Bottom Right */}
      <Box
        position="absolute"
        bottom="-200px"
        right="-200px"
        w="600px"
        h="600px"
        bg="radial-gradient(circle, rgba(147, 51, 234, 0.3) 0%, rgba(147, 51, 234, 0.1) 30%, transparent 70%)"
        borderRadius="50%"
        filter="blur(80px)"
        pointerEvents="none"
      />

      {/* Teal Gradient Overlay - Top Left */}
      <Box
        position="absolute"
        top="-200px"
        left="-200px"
        w="500px"
        h="500px"
        bg="radial-gradient(circle, rgba(0, 212, 170, 0.2) 0%, rgba(0, 212, 170, 0.05) 30%, transparent 70%)"
        borderRadius="50%"
        filter="blur(80px)"
        pointerEvents="none"
      />

      <Container maxW="7xl" h="100vh" display="flex" alignItems="center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          w="full"
        >
          <Flex direction="column" align="start" justify="center" h="full" pl="12">
            {/* Assignment Tag */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              mb="12"
            >
              <Box
                bg="#ff8c00"
                color="white"
                px="6"
                py="3"
                borderRadius="lg"
                fontSize="sm"
                fontWeight="700"
                fontFamily="Space Mono, monospace"
                textTransform="uppercase"
                letterSpacing="1px"
                boxShadow="0 8px 32px rgba(255, 140, 0, 0.4)"
                border="1px solid rgba(255, 140, 0, 0.3)"
              >
                Assignment
              </Box>
            </motion.div>

            {/* Main Title */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              mb="16"
            >
              <Heading
                fontSize={{ base: "5xl", md: "6xl", lg: "7xl", xl: "8xl" }}
                fontWeight="800"
                color="white"
                fontFamily="Sora, sans-serif"
                lineHeight="0.9"
                letterSpacing="-0.03em"
                textShadow="0 4px 20px rgba(0, 0, 0, 0.5)"
              >
                UI DEVELOPER
                <br />
                ASSIGNMENT
              </Heading>
            </motion.div>

            {/* Company Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <VStack align="start" spacing="3">
                <Text
                  fontSize="sm"
                  fontWeight="700"
                  color="white"
                  fontFamily="Space Mono, monospace"
                  textTransform="uppercase"
                  letterSpacing="2px"
                  opacity="0.8"
                >
                  Company
                </Text>
                <Text
                  fontSize="xl"
                  color="white"
                  fontFamily="Space Mono, monospace"
                  fontWeight="400"
                  letterSpacing="0.5px"
                >
                  Juspay Technologies Private Limited
                </Text>
              </VStack>
            </motion.div>
          </Flex>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Assignment;
