import {
  Box,
  Button,
  Divider,
  Flex,
  Grid,
  Icon,
  Stack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { CustomCard } from "../../../chakra/CustomCard";
import { BsCurrencyRupee } from "react-icons/bs";
import { FaBtc } from "react-icons/fa";
import { Fragment } from "react";
import { useNavigate } from "react-router-dom";

const Transactions = () => {
  const navigate = useNavigate();
  const textColor = useColorModeValue('gray.800', 'white');
  const secondaryTextColor = useColorModeValue('gray.600', 'dark.300');
  
  const transactions = [
    {
      id: "1",
      icon: BsCurrencyRupee,
      text: "INR Deposit",
      amount: "+ ₹81,123.10",
      timestamp: "2022-06-09 7:06 PM",
    },
    {
      id: "2",
      icon: FaBtc,
      text: "BTC  Sell",
      amount: "- 12.48513391 BTC",
      timestamp: "2022-06-09 7:06 PM",
    },
    {
      id: "3",
      icon: BsCurrencyRupee,
      text: "INR Deposit",
      amount: "+ ₹81,123.10",
      timestamp: "2022-06-09 7:06 PM",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
    >
      <CustomCard h="full" w="100%" maxW="100%">
        <Text 
          mb="6" 
          fontSize={{
            base: "xs",
            md: "sm",
          }} 
          color={secondaryTextColor}
          fontFamily="Space Mono, monospace"
        >
          Recent Transactions
        </Text>
        <Stack spacing={4}>
          {transactions.map((transaction, i) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
            >
              <Fragment>
                {i !== 0 && <Divider borderColor="rgba(255, 255, 255, 0.1)" />}
                <Flex gap="4">
                  <Grid
                    placeItems="center"
                    bg="rgba(0, 212, 170, 0.2)"
                    boxSize={10}
                    borderRadius="full"
                    border="1px solid rgba(0, 212, 170, 0.3)"
                  >
                    <Icon as={transaction.icon} color="accent.teal" />
                  </Grid>
                  <Flex justify="space-between" w="full">
                    <Stack spacing={0}>
                      <Text 
                        fontSize={{
                          base: "sm",
                          md: "md",
                        }}
                        color={textColor}
                        fontFamily="Space Mono, monospace"
                      >
                        {transaction.text}
                      </Text>
                      <Text 
                        fontSize={{
                          base: "xs",
                          md: "sm",
                        }} 
                        color="dark.400"
                        fontFamily="Space Mono, monospace"
                      >
                        {transaction.timestamp}
                      </Text>
                    </Stack>
                    <Text 
                      fontSize={{
                        base: "sm",
                        md: "md",
                      }}
                      color={transaction.amount.startsWith('+') ? 'accent.teal' : 'accent.orange'}
                      fontFamily="Space Mono, monospace"
                    >
                      {transaction.amount}
                    </Text>
                  </Flex>
                </Flex>
              </Fragment>
            </motion.div>
          ))}
        </Stack>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <Button 
            w="full" 
            mt="6" 
            variant="secondary"
            fontFamily="Space Mono, monospace"
            onClick={() => navigate('/transactions')}
          >
            View All
          </Button>
        </motion.div>
      </CustomCard>
    </motion.div>
  );
};

export default Transactions;
