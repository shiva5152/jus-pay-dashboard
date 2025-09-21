import {
  Button,
  Card,
  Flex,
  HStack,
  Icon,
  Input,
  InputGroup,
  InputLeftElement,
  Tag,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import DashboardLayout from "../../components/DashboardLayout";
import { AiOutlineDownload } from "react-icons/ai";
import { Tabs, TabList, TabPanels, Tab, TabPanel } from "@chakra-ui/react";
import TransactionTable from "./components/TransactionTable";
import { BsSearch } from "react-icons/bs";
const TransactionPage = () => {
  const tabs = [
    {
      name: "All",
      count: 349,
    },
    {
      name: "Deposit",
      count: 114,
    },
    {
      name: "Widthdraw",
      count: 55,
    },
    {
      name: "Trade",
      count: 50,
    },
  ];

  return (
    <DashboardLayout title="Transactions">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Flex justify="end" mt="6" mb="3">
          <Button 
            variant="secondary"
            leftIcon={<Icon as={AiOutlineDownload} />}
            fontFamily="Space Mono, monospace"
          >
            Export CSV
          </Button>
        </Flex>
        <Card 
          borderRadius="1rem" 
          bg="dark.900" 
          className="card-gradient"
          border="1px solid rgba(255, 255, 255, 0.1)"
          boxShadow="0 8px 32px rgba(0, 0, 0, 0.3)"
        >
          <Tabs>
            <TabList
              pt="4"
              display="flex"
              w="full"
              justifyContent="space-between"
            >
              <HStack>
                {tabs.map((tab, index) => (
                  <motion.div
                    key={tab.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1, duration: 0.4 }}
                  >
                    <Tab 
                      display="flex" 
                      gap="2" 
                      pb="4"
                      color="dark.300"
                      fontFamily="Space Mono, monospace"
                      _selected={{ color: "accent.teal", borderColor: "accent.teal" }}
                      _hover={{ color: "white" }}
                    >
                      {tab.name}{" "}
                      <Tag 
                        bg="rgba(0, 212, 170, 0.2)" 
                        color="accent.teal" 
                        borderRadius="full"
                        fontFamily="Space Mono, monospace"
                      >
                        {tab.count}
                      </Tag>
                    </Tab>
                  </motion.div>
                ))}
              </HStack>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.4 }}
              >
                <InputGroup maxW="200px" pr="6">
                  <InputLeftElement pointerEvents="none">
                    <Icon as={BsSearch} color="dark.300" />
                  </InputLeftElement>
                  <Input 
                    type="tel" 
                    placeholder="Search..." 
                    bg="dark.800"
                    border="1px solid rgba(255, 255, 255, 0.1)"
                    color="white"
                    fontFamily="Space Mono, monospace"
                    _placeholder={{ color: "dark.400" }}
                    _focus={{ borderColor: "accent.teal" }}
                  />
                </InputGroup>
              </motion.div>
            </TabList>

            <TabPanels>
              <TabPanel>
                <TransactionTable />
              </TabPanel>
              <TabPanel>
                <TransactionTable />
              </TabPanel>
              <TabPanel>
                <TransactionTable />
              </TabPanel>
              <TabPanel>
                <TransactionTable />
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Card>
      </motion.div>
    </DashboardLayout>
  );
};

export default TransactionPage;
