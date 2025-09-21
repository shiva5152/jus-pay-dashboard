import { IoMdMail } from "react-icons/io";
import { motion } from "framer-motion";
import DashboardLayout from "../../components/DashboardLayout";
import ContactCard from "./components/ContactCard";
import { IoMdCall } from "react-icons/io";
import { AiTwotoneMessage } from "react-icons/ai";
import InfoCard from "../Dashboard/components/InfoCard";
import { Stack, Flex, Box, Icon, Text, useColorModeValue } from "@chakra-ui/react";
const Support = () => {
  const bgColor = useColorModeValue('white', 'dark.900');
  const textColor = useColorModeValue('gray.800', 'white');
  const secondaryTextColor = useColorModeValue('gray.600', 'dark.300');
  const borderColor = useColorModeValue('rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.1)');
  const boxShadow = useColorModeValue('0 8px 32px rgba(0, 0, 0, 0.1)', '0 8px 32px rgba(0, 0, 0, 0.3)');
  
  return (
    <DashboardLayout title="Support">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Flex
          gap={{
            base: 4,
            md: 6,
          }}
          flexDir={{
            base: "column",
            lg: "row",
          }}
          align="stretch"
          h="full"
          minH={{
            base: "auto",
            md: "650px",
          }}
        >
          {/* Left Side - Three Cards Stacked */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{ flex: 1 }}
          >
            <Stack 
              spacing={{
                base: 4,
                md: 7,
              }} 
              justify="space-between"
            >
              {/* Phone Call Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
              >
                <Box
                  p="5"
                  borderRadius="1rem"
                  bg={bgColor}
                  className="card-gradient"
                  border={`1px solid ${borderColor}`}
                  boxShadow={boxShadow}
                  flex="1"
                >
                  <Stack spacing={3}>
                    <Icon as={IoMdMail} boxSize={6} color="accent.teal" />
                    <Text 
                      fontWeight="600" 
                      as="h2" 
                      fontSize={{
                        base: "lg",
                        md: "xl",
                      }}
                      color={textColor}
                      fontFamily="Sora, sans-serif"
                    >
                      Contact Us
                    </Text>
                    <Text 
                      fontSize={{
                        base: "xs",
                        md: "sm",
                      }} 
                      color={secondaryTextColor}
                      fontFamily="Space Mono, monospace"
                    >
                      Have a question or just want to know more? Feel free to reach out to us.
                    </Text>
                  </Stack>
                </Box>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
              >
                <Box
                  p="5"
                  borderRadius="1rem"
                  bg={bgColor}
                  className="card-gradient"
                  border={`1px solid ${borderColor}`}
                  boxShadow={boxShadow}
                  flex="1"
                >
                  <Stack spacing={3}>
                    <Icon as={IoMdCall} boxSize={6} color="accent.teal" />
                    <Text 
                      fontWeight="600" 
                      as="h2" 
                      fontSize={{
                        base: "lg",
                        md: "xl",
                      }}
                      color={textColor}
                      fontFamily="Sora, sans-serif"
                    >
                      Contact Us
                    </Text>
                    <Text 
                      fontSize={{
                        base: "xs",
                        md: "sm",
                      }} 
                      color={secondaryTextColor}
                      fontFamily="Space Mono, monospace"
                    >
                      Call Us on +91 9876543210
                    </Text>
                  </Stack>
                </Box>
              </motion.div>

              {/* Live Chat Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.4 }}
              >
                <Box
                  p="5"
                  borderRadius="1rem"
                  bg={bgColor}
                  className="card-gradient"
                  border={`1px solid ${borderColor}`}
                  boxShadow={boxShadow}
                  flex="1"
                >
                  <Stack spacing={3}>
                    <Icon as={AiTwotoneMessage} boxSize={6} color="accent.teal" />
                    <Text 
                      fontWeight="600" 
                      as="h2" 
                      fontSize={{
                        base: "lg",
                        md: "xl",
                      }}
                      color={textColor}
                      fontFamily="Sora, sans-serif"
                    >
                      Live Chat
                    </Text>
                    <Text 
                      fontSize={{
                        base: "xs",
                        md: "sm",
                      }} 
                      color={secondaryTextColor}
                      fontFamily="Space Mono, monospace"
                    >
                      Don't have time to wait for the answer? Chat with us now.
                    </Text>
                  </Stack>
                </Box>
              </motion.div>

              {/* Purple Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.4 }}
              >
                <InfoCard
                  inverted={true}
                  tagText="Contact"
                  imgUrl="/grid_bg.svg"
                  text="Learn more about our real estate, mortgage, and corporate account services"
                />
              </motion.div>
            </Stack>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            style={{ flex: 1 }}
          >
            <ContactCard />
          </motion.div>
        </Flex>
      </motion.div>
    </DashboardLayout>
  );
};

export default Support;
