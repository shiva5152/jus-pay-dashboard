import {
  Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
  TableContainer,
  Stack,
  Text,
  Tag,
  Box,
  HStack,
  Icon,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useState, useMemo, useEffect } from "react";
import { tableData } from "../../../constants";

const TransactionTable = ({ searchTerm = "", selectedFilter = "All", onCountsUpdate, onFilteredDataUpdate }) => {
  const textColor = useColorModeValue('gray.800', 'white');
  const secondaryTextColor = useColorModeValue('gray.600', 'dark.300');
  const headerBg = useColorModeValue('gray.50', 'dark.800');
  const borderColor = useColorModeValue('rgba(0, 0, 0, 0.1)', 'rgba(255, 255, 255, 0.1)');
  
  const actualCounts = useMemo(() => ({
    All: tableData.length,
    Deposit: tableData.filter(item => item.type.category === "Deposit").length,
    Withdraw: tableData.filter(item => item.type.category === "Withdraw").length,
    Trade: tableData.filter(item => item.type.category === "Trade").length,
  }), []); // Empty dependency array since tableData is static

  useEffect(() => {
    if (onCountsUpdate) {
      onCountsUpdate(actualCounts);
    }
  }, [actualCounts, onCountsUpdate]);

  const statusColor = {
    pending: "dark.400",
    processing: "accent.orange",
    completed: "accent.teal",
    cancelled: "red.500",
  };

  // Filter and search logic
  const filteredData = useMemo(() => {
    let filtered = tableData;

    // Filter by category
    if (selectedFilter !== "All") {
      filtered = filtered.filter(item => item.type.category === selectedFilter);
    }

    // Search functionality - now includes status
    if (searchTerm && searchTerm.trim() !== "") {
      filtered = filtered.filter(item =>
        item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.type.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.type.tag.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.amount.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.date.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.time.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [searchTerm, selectedFilter]);

  // Pass filtered data back to parent for CSV export
  useEffect(() => {
    if (onFilteredDataUpdate) {
      onFilteredDataUpdate(filteredData);
    }
  }, [filteredData, onFilteredDataUpdate]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <TableContainer 
        maxH="500px" 
        overflowY="auto"
        css={{
          '&::-webkit-scrollbar': {
            width: '6px',
          },
          '&::-webkit-scrollbar-track': {
            background: useColorModeValue('rgba(0, 0, 0, 0.1)', 'rgba(255, 255, 255, 0.1)'),
            borderRadius: '3px',
          },
          '&::-webkit-scrollbar-thumb': {
            background: 'rgba(0, 212, 170, 0.5)',
            borderRadius: '3px',
          },
          '&::-webkit-scrollbar-thumb:hover': {
            background: 'rgba(0, 212, 170, 0.7)',
          },
        }}
      >
        <Table variant="unstyled" size="sm">
          <Thead position="sticky" top="0" zIndex="1" bg={headerBg}>
            <Tr borderBottom={`1px solid ${borderColor}`}>
              <Th 
                color={secondaryTextColor} 
                fontSize="xs" 
                fontWeight="600" 
                textTransform="uppercase"
                letterSpacing="0.5px"
                fontFamily="Space Mono, monospace"
                pb={4}
              >
                ID
              </Th>
              <Th 
                color={secondaryTextColor} 
                fontSize="xs" 
                fontWeight="600" 
                textTransform="uppercase"
                letterSpacing="0.5px"
                fontFamily="Space Mono, monospace"
                pb={4}
              >
                Date & Time
              </Th>
              <Th 
                color={secondaryTextColor} 
                fontSize="xs" 
                fontWeight="600" 
                textTransform="uppercase"
                letterSpacing="0.5px"
                fontFamily="Space Mono, monospace"
                pb={4}
              >
                Type
              </Th>
              <Th 
                color={secondaryTextColor} 
                fontSize="xs" 
                fontWeight="600" 
                textTransform="uppercase"
                letterSpacing="0.5px"
                fontFamily="Space Mono, monospace"
                pb={4}
              >
                Amount
              </Th>
              <Th 
                color={secondaryTextColor} 
                fontSize="xs" 
                fontWeight="600" 
                textTransform="uppercase"
                letterSpacing="0.5px"
                fontFamily="Space Mono, monospace"
                pb={4}
              >
                Status
              </Th>
            </Tr>
          </Thead>
          <Tbody>
            {filteredData.map((data, index) => (
              <motion.tr
                key={data.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                borderBottom="1px solid rgba(255, 255, 255, 0.05)"
                _hover={{
                  bg: "rgba(255, 255, 255, 0.02)",
                }}
              >
                <Td py={4}>
                  <Text 
                    fontSize="sm" 
                    fontWeight="600" 
                    color={textColor}
                    fontFamily="Space Mono, monospace"
                  >
                    {data.id}
                  </Text>
                </Td>
                <Td py={4}>
                  <Stack spacing={1}>
                    <Text 
                      fontSize="sm" 
                      fontWeight="500" 
                      color={textColor}
                      fontFamily="Space Mono, monospace"
                    >
                      {data.date}
                    </Text>
                    <Text 
                      fontSize="xs" 
                      color="dark.400"
                      fontFamily="Space Mono, monospace"
                    >
                      {data.time}
                    </Text>
                  </Stack>
                </Td>
                <Td py={4}>
                  <HStack spacing={3}>
                    <Box
                      bg="rgba(0, 212, 170, 0.2)"
                      p={2}
                      borderRadius="lg"
                      border="1px solid rgba(0, 212, 170, 0.3)"
                    >
                      <Icon as={data.type.icon} color="accent.teal" boxSize={4} />
                    </Box>
                    <Stack spacing={1}>
                      <Text 
                        fontSize="sm" 
                        fontWeight="500" 
                        color={textColor}
                        fontFamily="Space Mono, monospace"
                      >
                        {data.type.name}
                      </Text>
                      <Text 
                        fontSize="xs" 
                        color="dark.400"
                        fontFamily="Space Mono, monospace"
                      >
                        {data.type?.tag}
                      </Text>
                    </Stack>
                  </HStack>
                </Td>
                <Td py={4}>
                  <Text 
                    fontSize="sm" 
                    fontWeight="600" 
                    color={data.amount.startsWith('+') ? 'accent.teal' : data.amount.startsWith('-') ? 'accent.orange' : 'white'}
                    fontFamily="Space Mono, monospace"
                  >
                    {data.amount}
                  </Text>
                </Td>
                <Td py={4}>
                  <Tag
                    bg={statusColor[data.status]}
                    color={textColor}
                    borderRadius="full"
                    fontSize="xs"
                    fontWeight="500"
                    px={3}
                    py={1}
                    fontFamily="Space Mono, monospace"
                    textTransform="capitalize"
                  >
                    {data.status}
                  </Tag>
                </Td>
              </motion.tr>
            ))}
          </Tbody>
        </Table>
        {filteredData.length === 0 && (
          <Box textAlign="center" py={8}>
            <Text color="dark.400" fontFamily="Space Mono, monospace">
              No transactions found
            </Text>
          </Box>
        )}
      </TableContainer>
    </motion.div>
  );
};

export default TransactionTable;
