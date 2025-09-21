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
  Select,
  VStack,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { AiOutlineDownload } from "react-icons/ai";
import TransactionTable from "./components/TransactionTable";
import { BsSearch } from "react-icons/bs";
import { useAppDispatch, useAppSelector } from "../../store/hooks.js";
import {
  setSearchTerm,
  setSelectedCategory,
  setSelectedStatus,
  setDateRange,
  setCurrentPage,
  updateFilteredData,
  updateCounts,
} from "../../store/slices/transactionSlice.js";
import { filterTransactions, calculateCounts } from "../../utils/filterUtils.js";
import ReactPaginate from "react-paginate";
const TransactionPage = () => {
  const dispatch = useAppDispatch();
  const {
    data,
    filteredData,
    searchTerm,
    selectedCategory,
    selectedStatus,
    dateRange,
    pagination,
    counts,
  } = useAppSelector((state) => state.transactions);
  
  const bgColor = useColorModeValue('white', 'dark.900');
  const textColor = useColorModeValue('gray.800', 'white');
  const secondaryTextColor = useColorModeValue('gray.600', 'dark.300');
  const borderColor = useColorModeValue('rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.1)');
  const inputBg = useColorModeValue('white', 'dark.800');
  const inputBorder = useColorModeValue('rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.1)');

  // Filter data whenever filters change
  useEffect(() => {
    const filtered = filterTransactions(data, {
      searchTerm,
      selectedCategory,
      selectedStatus,
      dateRange,
    });
    dispatch(updateFilteredData(filtered));
    dispatch(updateCounts(calculateCounts(filtered)));
  }, [data, searchTerm, selectedCategory, selectedStatus, dateRange, dispatch]);

  // Get paginated data
  const startIndex = (pagination.currentPage - 1) * pagination.itemsPerPage;
  const endIndex = startIndex + pagination.itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, endIndex);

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
    link.setAttribute("download", `transactions_${selectedCategory.toLowerCase()}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const tabs = [
    {
      name: "All",
      count: counts.All,
    },
    {
      name: "Deposit",
      count: counts.Deposit,
    },
    {
      name: "Withdraw",
      count: counts.Withdraw,
    },
    {
      name: "Trade",
      count: counts.Trade,
    },
  ];

  const statusOptions = [
    { value: "All", label: "All Status" },
    { value: "pending", label: "Pending" },
    { value: "processing", label: "Processing" },
    { value: "completed", label: "Completed" },
    { value: "cancelled", label: "Cancelled" },
  ];

  const handlePageChange = ({ selected }) => {
    dispatch(setCurrentPage(selected + 1));
  };

  return (
    <DashboardLayout title="Transactions">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Flex 
          justify={{
            base: "center",
            md: "end",
          }} 
          mt="2" 
          mb="3"
        >
          <Button 
            className="export-csv-button"
            variant="secondary"
            leftIcon={<Icon as={AiOutlineDownload} />}
            fontFamily="Space Mono, monospace"
            size={{
              base: "sm",
              md: "md",
            }}
            px={{
              base: "4",
              md: "6",
            }}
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
        <Box 
          pt={{
            base: "3",
            md: "4",
          }} 
          px={{
            base: "3",
            md: "4",
          }}
          display="flex" 
          w="full" 
          justifyContent="space-between"
          flexDir={{
            base: "column",
            md: "row",
          }}
          gap={{
            base: 4,
            md: 0,
          }}
          align={{
            base: "stretch",
            md: "center",
          }}
        >
          <HStack
            overflowX="auto"
            spacing={{
              base: 1,
              md: 4,
            }}
            pb={{
              base: 2,
              md: 0,
            }}
            css={{
              '&::-webkit-scrollbar': {
                height: '4px',
              },
              '&::-webkit-scrollbar-track': {
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '2px',
              },
              '&::-webkit-scrollbar-thumb': {
                background: 'rgba(0, 212, 170, 0.5)',
                borderRadius: '2px',
              },
              '&::-webkit-scrollbar-thumb:hover': {
                background: 'rgba(0, 212, 170, 0.7)',
              },
            }}
          >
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
                  gap={{
                    base: "1",
                    md: "2",
                  }} 
                  pb="4"
                  px={{
                    base: "2",
                    md: "4",
                  }}
                  fontSize={{
                    base: "xs",
                    md: "sm",
                  }}
                  color={selectedCategory === tab.name ? "accent.teal" : secondaryTextColor}
                  fontFamily="Space Mono, monospace"
                  borderBottom={selectedCategory === tab.name ? "2px solid" : "2px solid transparent"}
                  borderColor={selectedCategory === tab.name ? "accent.teal" : "transparent"}
                  borderRadius="0"
                  _hover={{ color: "white" }}
                  onClick={() => dispatch(setSelectedCategory(tab.name))}
                  flexShrink={0}
                >
                  {tab.name}{" "}
                  <Tag 
                    bg="rgba(0, 212, 170, 0.2)" 
                    color="accent.teal" 
                    borderRadius="full"
                    fontFamily="Space Mono, monospace"
                    size={{
                      base: "sm",
                      md: "md",
                    }}
                    fontSize={{
                      base: "xs",
                      md: "sm",
                    }}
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
                w={{
                  base: "100%",
                  md: "auto",
                }}
              >
                <InputGroup 
                  maxW={{
                    base: "100%",
                    sm: "100%",
                    md: "250px",
                    lg: "300px",
                  }} 
                  pr="6"
                  size={{
                    base: "md",
                    md: "md",
                  }}
                >
                  <InputLeftElement 
                    pointerEvents="none"
                    pl={{
                      base: "3",
                      md: "4",
                    }}
                  >
                    <Icon 
                      as={BsSearch} 
                      color={secondaryTextColor}
                      boxSize={{
                        base: "16px",
                        md: "18px",
                      }}
                    />
                  </InputLeftElement>
                  <Input 
                    type="text" 
                    placeholder="Search by ID, type, amount, status..." 
                    bg={inputBg}
                    border={`1px solid ${inputBorder}`}
                    color={textColor}
                    fontFamily="Space Mono, monospace"
                    fontSize={{
                      base: "sm",
                      md: "sm",
                    }}
                    pl={{
                      base: "10",
                      md: "12",
                    }}
                    py={{
                      base: "3",
                      md: "4",
                    }}
                    borderRadius={{
                      base: "lg",
                      md: "md",
                    }}
                    _placeholder={{ 
                      color: secondaryTextColor,
                      fontSize: {
                        base: "xs",
                        md: "sm",
                      }
                    }}
                    _focus={{ 
                      borderColor: "accent.teal",
                      boxShadow: "0 0 0 1px var(--chakra-colors-accent-teal)"
                    }}
                    _hover={{
                      borderColor: "accent.teal"
                    }}
                    value={searchTerm}
                    onChange={(e) => dispatch(setSearchTerm(e.target.value))}
                  />
                </InputGroup>
              </motion.div>
        </Box>

        {/* Additional Filters */}
        <Box 
          p={{
            base: "3",
            md: "4",
          }} 
          borderTop={`1px solid ${borderColor}`}
          bg={useColorModeValue('rgba(0, 0, 0, 0.02)', 'rgba(255, 255, 255, 0.02)')}
        >
          <VStack 
            spacing={{
              base: 3,
              md: 4,
            }} 
            align={{
              base: "stretch",
              md: "flex-start",
            }}
            w="full"
          >
            <HStack 
              spacing={{
                base: 2,
                md: 4,
              }} 
              wrap="wrap"
              justify={{
                base: "center",
                md: "flex-start",
              }}
              w="full"
            >
            <VStack align="start" spacing="2">
              <Text fontSize={{
                base: "xs",
                md: "sm",
              }} color={secondaryTextColor} fontFamily="Space Mono, monospace">
                Status Filter:
              </Text>
              <Select
                value={selectedStatus}
                onChange={(e) => dispatch(setSelectedStatus(e.target.value))}
                bg={inputBg}
                border={`1px solid ${inputBorder}`}
                color={textColor}
                fontFamily="Space Mono, monospace"
                size={{
                  base: "sm",
                  md: "md",
                }}
                w={{
                  base: "120px",
                  md: "150px",
                }}
                fontSize={{
                  base: "xs",
                  md: "sm",
                }}
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            </VStack>

            <VStack align="start" spacing="2">
              <Text fontSize={{
                base: "xs",
                md: "sm",
              }} color={secondaryTextColor} fontFamily="Space Mono, monospace">
                Start Date:
              </Text>
              <Input
                type="date"
                value={dateRange.startDate || ''}
                onChange={(e) => dispatch(setDateRange({
                  ...dateRange,
                  startDate: e.target.value
                }))}
                bg={inputBg}
                border={`1px solid ${inputBorder}`}
                color={textColor}
                fontFamily="Space Mono, monospace"
                size={{
                  base: "sm",
                  md: "md",
                }}
                w={{
                  base: "120px",
                  md: "150px",
                }}
                fontSize={{
                  base: "xs",
                  md: "sm",
                }}
              />
            </VStack>

            <VStack align="start" spacing="2">
              <Text fontSize={{
                base: "xs",
                md: "sm",
              }} color={secondaryTextColor} fontFamily="Space Mono, monospace">
                End Date:
              </Text>
              <Input
                type="date"
                value={dateRange.endDate || ''}
                onChange={(e) => dispatch(setDateRange({
                  ...dateRange,
                  endDate: e.target.value
                }))}
                bg={inputBg}
                border={`1px solid ${inputBorder}`}
                color={textColor}
                fontFamily="Space Mono, monospace"
                size={{
                  base: "sm",
                  md: "md",
                }}
                w={{
                  base: "120px",
                  md: "150px",
                }}
                fontSize={{
                  base: "xs",
                  md: "sm",
                }}
              />
            </VStack>
            </HStack>
          </VStack>
        </Box>

        <Box 
          px={{
            base: "3",
            md: "4",
          }} 
          pt={{
            base: "3",
            md: "4",
          }}
        >
          <TransactionTable data={paginatedData} />
        </Box>

        {/* Pagination */}
        {pagination.totalItems > pagination.itemsPerPage && (
          <Box 
            p={{
              base: "3",
              md: "4",
            }} 
            borderTop={`1px solid ${borderColor}`}
            bg={useColorModeValue('rgba(0, 0, 0, 0.02)', 'rgba(255, 255, 255, 0.02)')}
          >
            <Flex justify="center" align="center">
              <ReactPaginate
                previousLabel="Previous"
                nextLabel="Next"
                breakLabel="..."
                pageCount={Math.ceil(pagination.totalItems / pagination.itemsPerPage)}
                marginPagesDisplayed={2}
                pageRangeDisplayed={5}
                onPageChange={handlePageChange}
                containerClassName="pagination"
                activeClassName="active"
                previousClassName="pagination-previous"
                nextClassName="pagination-next"
                pageClassName="pagination-page"
                breakClassName="pagination-break"
                disabledClassName="pagination-disabled"
                forcePage={pagination.currentPage - 1}
              />
            </Flex>
          </Box>
        )}
        </Card>
      </motion.div>
    </DashboardLayout>
  );
};

export default TransactionPage;
