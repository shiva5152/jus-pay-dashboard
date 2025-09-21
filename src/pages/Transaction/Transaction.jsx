import {
  Box,
  Button,
  Card,
  Flex,
  HStack,
  Icon,
  Input,
  InputGroup,
  InputLeftElement,
  Tag,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { AiOutlineDownload } from "react-icons/ai";
import TransactionTable from "./components/TransactionTable";
import { BsSearch } from "react-icons/bs";
const TransactionPage = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [actualCounts, setActualCounts] = useState({
    All: 0,
    Deposit: 0,
    Withdraw: 0,
    Trade: 0,
  });
  const [filteredData, setFilteredData] = useState([]);
  
  const bgColor = useColorModeValue('white', 'dark.900');
  const textColor = useColorModeValue('gray.800', 'white');
  const secondaryTextColor = useColorModeValue('gray.600', 'dark.300');
  const borderColor = useColorModeValue('rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.1)');
  const inputBg = useColorModeValue('white', 'dark.800');
  const inputBorder = useColorModeValue('rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.1)');

  // CSV Export function
  const exportToCSV = () => {
    if (filteredData.length === 0) {
      alert("No data to export!");
      return;
    }

    // CSV headers
    const headers = ["ID", "Date", "Time", "Type", "Tag", "Amount", "Status"];
    
    // Convert data to CSV format
    const csvContent = [
      headers.join(","),
      ...filteredData.map(row => [
        row.id,
        row.date,
        row.time,
        `"${row.type.name}"`,
        `"${row.type.tag}"`,
        `"${row.amount}"`,
        row.status
      ].join(","))
    ].join("\n");

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `transactions_${selectedFilter.toLowerCase()}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const tabs = [
    {
      name: "All",
      count: actualCounts.All,
    },
    {
      name: "Deposit",
      count: actualCounts.Deposit,
    },
    {
      name: "Withdraw",
      count: actualCounts.Withdraw,
    },
    {
      name: "Trade",
      count: actualCounts.Trade,
    },
  ];

  return (
    <DashboardLayout title="Transactions">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Flex justify="end" mt="2" mb="3">
          <Button 
            className="export-csv-button"
            variant="secondary"
            leftIcon={<Icon as={AiOutlineDownload} />}
            fontFamily="Space Mono, monospace"
            onClick={exportToCSV}
          >
            Export CSV
          </Button>
        </Flex>
        <Card 
          borderRadius="1rem" 
          bg={bgColor} 
          className="card-gradient"
          border={`1px solid ${borderColor}`}
          boxShadow={useColorModeValue('0 8px 32px rgba(0, 0, 0, 0.1)', '0 8px 32px rgba(0, 0, 0, 0.3)')}
        >
        <Box pt="4" display="flex" w="full" justifyContent="space-between">
          <HStack>
            {tabs.map((tab, index) => (
              <motion.div
                key={tab.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.4 }}
              >
                <Button
                  variant="ghost"
                  display="flex" 
                  gap="2" 
                  pb="4"
                  color={selectedFilter === tab.name ? "accent.teal" : "dark.300"}
                  fontFamily="Space Mono, monospace"
                  borderBottom={selectedFilter === tab.name ? "2px solid" : "2px solid transparent"}
                  borderColor={selectedFilter === tab.name ? "accent.teal" : "transparent"}
                  borderRadius="0"
                  _hover={{ color: "white" }}
                  onClick={() => setSelectedFilter(tab.name)}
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
                </Button>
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
                    type="text" 
                    placeholder="Search by ID, type, amount, status..." 
                    bg={inputBg}
                    border={`1px solid ${inputBorder}`}
                    color={textColor}
                    fontFamily="Space Mono, monospace"
                    _placeholder={{ color: secondaryTextColor }}
                    _focus={{ borderColor: "accent.teal" }}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>
              </motion.div>
        </Box>

        <Box px={0} pt={4}>
          <TransactionTable 
            searchTerm={searchTerm} 
            selectedFilter={selectedFilter} 
            onCountsUpdate={setActualCounts}
            onFilteredDataUpdate={setFilteredData}
          />
        </Box>
        </Card>
      </motion.div>
    </DashboardLayout>
  );
};

export default TransactionPage;
