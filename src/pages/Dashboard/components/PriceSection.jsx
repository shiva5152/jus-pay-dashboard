import {
  Button,
  Flex,
  HStack,
  Icon,
  Image,
  Stack,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { CustomCard } from "../../../chakra/CustomCard";
import { BsArrowUpRight } from "react-icons/bs";
import { AiFillPlusCircle, AiOutlineMinusCircle } from "react-icons/ai";

const PriceSection = () => {
  const timestamps = ["7:15 PM", "7:55 PM", "8:55 PM", "9:55 PM", "10:55 PM"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
    >
      <CustomCard>
        <Flex justify="space-between" align="start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Stack>
              <HStack color="dark.300">
                <Text fontSize="sm" fontFamily="Space Mono, monospace">Bitcoin Price</Text>
              </HStack>
              <HStack
                spacing={2}
                align={{
                  base: "flex-start",
                  sm: "center",
                }}
                flexDir={{
                  base: "column",
                  sm: "row",
                }}
              >
                <HStack>
                  <Text 
                    textStyle="h2" 
                    fontWeight="600" 
                    color="white"
                    fontFamily="Sora, sans-serif"
                  >
                    ₹ 2,45,000
                  </Text>{" "}
                  <HStack fontWeight="medium" color="accent.teal">
                    <Icon as={BsArrowUpRight} />
                    <Text fontSize="sm" fontWeight="medium" fontFamily="Space Mono, monospace">
                      +22%
                    </Text>
                  </HStack>{" "}
                </HStack>
              </HStack>
            </Stack>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <HStack spacing={3}>
              <Button 
                variant="primary"
                leftIcon={<Icon as={AiFillPlusCircle} />}
                fontFamily="Space Mono, monospace"
              >
                Buy
              </Button>
              <Button 
                variant="secondary"
                leftIcon={<Icon as={AiOutlineMinusCircle} />}
                fontFamily="Space Mono, monospace"
              >
                Sell
              </Button>
            </HStack>
          </motion.div>
        </Flex>
        <Tabs variant="soft-rounded">
          <Flex justify="end">
            <TabList bg="dark.800" p="3px" borderRadius="lg">
              {["1H", "1D", "1W", "1M"].map((tab) => (
                <Tab
                  _selected={{ bg: "accent.teal", color: "white" }}
                  key={tab}
                  fontSize="sm"
                  p="6px"
                  borderRadius="4"
                  color="dark.300"
                  fontFamily="Space Mono, monospace"
                  _hover={{ color: "white" }}
                >
                  {tab}
                </Tab>
              ))}
            </TabList>
          </Flex>
          <TabPanels>
            <TabPanel>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <Image w="100%" src="/graph.svg" mt="3rem" />
                <HStack justify="space-between">
                  {timestamps.map((timestamp) => (
                    <Text 
                      key={timestamp} 
                      fontSize="sm" 
                      color="dark.300"
                      fontFamily="Space Mono, monospace"
                    >
                      {timestamp}
                    </Text>
                  ))}
                </HStack>
              </motion.div>
            </TabPanel>
            <TabPanel>
              <Text color="dark.300" fontFamily="Space Mono, monospace">Coming soon...</Text>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </CustomCard>
    </motion.div>
  );
};

export default PriceSection;
