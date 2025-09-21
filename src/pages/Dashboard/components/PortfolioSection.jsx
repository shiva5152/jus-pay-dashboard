import { Button, HStack, Icon, Stack, Tag, Text, useColorModeValue } from "@chakra-ui/react";
import React from "react";
import { motion } from "framer-motion";
import {
  AiOutlineInfoCircle,
  AiOutlineArrowDown,
  AiOutlineArrowUp,
} from "react-icons/ai";
const PortfolioSection = () => {
  const bgColor = useColorModeValue('white', 'dark.900');
  const textColor = useColorModeValue('gray.800', 'white');
  const secondaryTextColor = useColorModeValue('gray.600', 'dark.300');
  const borderColor = useColorModeValue('rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.1)');
  const boxShadow = useColorModeValue('0 8px 32px rgba(0, 0, 0, 0.1)', '0 8px 32px rgba(0, 0, 0, 0.3)');
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <HStack
        justify="space-between"
        bg={bgColor}
        className="card-gradient"
        borderRadius="xl"
        p={{
          base: "4",
          md: "6",
        }}
        align={{
          base: "flex-start",
          md: "center",
        }}
        flexDir={{
          base: "column",
          md: "row",
        }}
        spacing={{
          base: 4,
          md: 0,
        }}
        border={`1px solid ${borderColor}`}
        boxShadow={boxShadow}
        w="100%"
        maxW="100%"
        overflow="visible"
      >
        <HStack
          spacing={{
            base: 0,
            md: 4,
            xl: 8,
          }}
          align={{
            base: "flex-start",
            md: "center",
          }}
          flexDir={{
            base: "column",
            md: "row",
          }}
          flex="1"
          minW="0"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Stack>
              <HStack color={secondaryTextColor}>
                <Text fontSize={{
                  base: "xs",
                  md: "sm",
                }} fontFamily="Space Mono, monospace">Total Portfolio Value</Text>
                <Icon as={AiOutlineInfoCircle} />
              </HStack>
              <Text 
                fontSize={{
                  base: "lg",
                  md: "xl",
                  lg: "2xl",
                }}
                fontWeight="600" 
                color={textColor}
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
              <HStack color={secondaryTextColor}>
                <Text fontSize={{
                  base: "xs",
                  md: "sm",
                }} fontFamily="Space Mono, monospace">Wallet Balances</Text>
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
                    color={textColor}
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
                    color={textColor}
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
          <HStack 
            spacing={{
              base: 2,
              md: 3,
            }}
            flexShrink={0}
          >
            <Button 
              variant="primary"
              leftIcon={<Icon as={AiOutlineArrowDown} />}
              fontFamily="Space Mono, monospace"
              size={{
                base: "sm",
                md: "md",
              }}
            >
              Deposit
            </Button>
            <Button 
              variant="secondary"
              leftIcon={<Icon as={AiOutlineArrowUp} />}
              fontFamily="Space Mono, monospace"
              size={{
                base: "sm",
                md: "md",
              }}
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
