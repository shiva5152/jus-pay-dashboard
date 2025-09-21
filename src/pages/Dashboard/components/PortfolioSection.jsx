import { Button, HStack, Icon, Stack, Tag, Text } from "@chakra-ui/react";
import React from "react";
import { motion } from "framer-motion";
import {
  AiOutlineInfoCircle,
  AiOutlineArrowDown,
  AiOutlineArrowUp,
} from "react-icons/ai";
const PortfolioSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <HStack
        justify="space-between"
        bg="dark.900"
        className="card-gradient"
        borderRadius="xl"
        p="6"
        align={{
          base: "flex-start",
          xl: "center",
        }}
        flexDir={{
          base: "column",
          xl: "row",
        }}
        spacing={{
          base: 4,
          xl: 0,
        }}
        border="1px solid rgba(255, 255, 255, 0.1)"
        boxShadow="0 8px 32px rgba(0, 0, 0, 0.3)"
      >
        <HStack
          spacing={{
            base: 0,
            xl: 16,
          }}
          align={{
            base: "flex-start",
            xl: "center",
          }}
          flexDir={{
            base: "column",
            xl: "row",
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Stack>
              <HStack color="dark.300">
                <Text fontSize="sm" fontFamily="Space Mono, monospace">Total Portfolio Value</Text>
                <Icon as={AiOutlineInfoCircle} />
              </HStack>
              <Text 
                textStyle="h2" 
                fontWeight="600" 
                color="white"
                fontFamily="Sora, sans-serif"
              >
                ₹ 112,312.24
              </Text>
            </Stack>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Stack>
              <HStack color="dark.300">
                <Text fontSize="sm" fontFamily="Space Mono, monospace">Wallet Balances</Text>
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
                    22.39401000
                  </Text>{" "}
                  <Tag 
                    bg="accent.teal" 
                    color="white" 
                    fontWeight="medium"
                    fontFamily="Space Mono, monospace"
                  >
                    BTC
                  </Tag>
                </HStack>
                <HStack>
                  <Text 
                    textStyle="h2" 
                    fontWeight="600" 
                    color="white"
                    fontFamily="Sora, sans-serif"
                  >
                    ₹ 1,300.00
                  </Text>{" "}
                  <Tag 
                    bg="accent.purple" 
                    color="white"
                    fontFamily="Space Mono, monospace"
                  >
                    INR
                  </Tag>
                </HStack>
              </HStack>
            </Stack>
          </motion.div>
        </HStack>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <HStack spacing={3}>
            <Button 
              variant="primary"
              leftIcon={<Icon as={AiOutlineArrowDown} />}
              fontFamily="Space Mono, monospace"
            >
              Deposit
            </Button>
            <Button 
              variant="secondary"
              leftIcon={<Icon as={AiOutlineArrowUp} />}
              fontFamily="Space Mono, monospace"
            >
              Withdraw
            </Button>
          </HStack>
        </motion.div>
      </HStack>
    </motion.div>
  );
};

export default PortfolioSection;
