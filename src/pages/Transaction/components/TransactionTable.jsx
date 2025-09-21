import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Text,
  Tag,
  Box,
  HStack,
  Icon,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

const TransactionTable = ({ data = [] }) => {
  const textColor = useColorModeValue('gray.800', 'white');
  const secondaryTextColor = useColorModeValue('gray.600', 'dark.300');
  const headerBg = useColorModeValue('gray.50', 'dark.800');
  const borderColor = useColorModeValue('rgba(0, 0, 0, 0.1)', 'rgba(255, 255, 255, 0.1)');

  const statusColor = {
    pending: useColorModeValue("gray.500", "dark.400"),
    processing: "accent.orange",
    completed: "accent.teal",
    cancelled: useColorModeValue("red.600", "red.500"),
  };

  const tableAnimate = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delayChildren: 0.1,
        staggerChildren: 0.05,
      },
    },
  };

  const rowAnimate = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={tableAnimate}
      style={{ width: "100%", overflowX: "auto" }}
      transition={{ duration: 0.5 }}
    >
      <TableContainer
        maxH={{
          base: "400px",
          md: "500px",
        }}
        overflowY="auto"
        overflowX={{
          base: "auto",
          md: "hidden",
        }}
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
        <Table variant="unstyled" size="sm" role="table" aria-label="Transaction history table">
          <Thead position="sticky" top="0" zIndex="1" bg={headerBg}>
            <Tr borderBottom={`1px solid ${borderColor}`} role="row">
              <Th 
                color={secondaryTextColor} 
                fontSize="xs" 
                fontWeight="600" 
                textTransform="uppercase"
                letterSpacing="0.5px"
                fontFamily="Space Mono, monospace"
                pb={4}
                role="columnheader"
                scope="col"
                aria-sort="none"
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
                role="columnheader"
                scope="col"
                aria-sort="none"
              >
                Date
              </Th>
              <Th 
                color={secondaryTextColor} 
                fontSize="xs" 
                fontWeight="600" 
                textTransform="uppercase"
                letterSpacing="0.5px"
                fontFamily="Space Mono, monospace"
                pb={4}
                role="columnheader"
                scope="col"
                aria-sort="none"
              >
                Time
              </Th>
              <Th 
                color={secondaryTextColor} 
                fontSize="xs" 
                fontWeight="600" 
                textTransform="uppercase"
                letterSpacing="0.5px"
                fontFamily="Space Mono, monospace"
                pb={4}
                role="columnheader"
                scope="col"
                aria-sort="none"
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
                role="columnheader"
                scope="col"
                aria-sort="none"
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
                role="columnheader"
                scope="col"
                aria-sort="none"
              >
                Status
              </Th>
            </Tr>
          </Thead>
          <Tbody>
            {data.map((row) => (
              <motion.tr key={row.id} variants={rowAnimate}>
                <Td fontSize="sm" color={textColor} fontFamily="Space Mono, monospace">
                  {row.id}
                </Td>
                <Td fontSize="sm" color={textColor} fontFamily="Space Mono, monospace">
                  {row.date}
                </Td>
                <Td fontSize="sm" color={textColor} fontFamily="Space Mono, monospace">
                  {row.time}
                </Td>
                <Td>
                  <HStack>
                    <Icon as={row.type.icon} />
                    <Text fontSize="sm" color={textColor} fontFamily="Space Mono, monospace">
                      {row.type.name}
                    </Text>
                    <Tag size="sm" bg="accent.purple" color="white" borderRadius="full" fontFamily="Space Mono, monospace">
                      {row.type.tag}
                    </Tag>
                  </HStack>
                </Td>
                <Td fontSize="sm" color={textColor} fontFamily="Space Mono, monospace">
                  {row.amount}
                </Td>
                <Td fontSize="sm" color={textColor} fontFamily="Space Mono, monospace">
                  <Tag
                    bg={statusColor[row.status.toLowerCase()]}
                    color="white"
                    borderRadius="full"
                    fontFamily="Space Mono, monospace"
                  >
                    {row.status}
                  </Tag>
                </Td>
              </motion.tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </motion.div>
  );
};

export default TransactionTable;