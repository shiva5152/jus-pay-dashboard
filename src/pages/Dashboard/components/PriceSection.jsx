import {
  Button,
  Flex,
  HStack,
  Icon,
  Stack,
  Text,
  Box,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { CustomCard } from "../../../chakra/CustomCard";
import { BsArrowUpRight } from "react-icons/bs";
import { AiFillPlusCircle, AiOutlineMinusCircle } from "react-icons/ai";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  ReferenceLine,
} from "recharts";

const PriceSection = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState("1H");
  const [hoveredPoint, setHoveredPoint] = useState(null);
  
  const textColor = useColorModeValue('gray.800', 'white');
  const secondaryTextColor = useColorModeValue('gray.600', 'dark.300');

  // Mock data for different time ranges
  const mockData = {
    "1H": [
      { time: "7:15 PM", price: 242000, volume: 1250 },
      { time: "7:25 PM", price: 243500, volume: 1100 },
      { time: "7:35 PM", price: 241800, volume: 1350 },
      { time: "7:45 PM", price: 244200, volume: 1200 },
      { time: "7:55 PM", price: 245000, volume: 1400 },
      { time: "8:05 PM", price: 243800, volume: 1150 },
      { time: "8:15 PM", price: 246500, volume: 1600 },
      { time: "8:25 PM", price: 245200, volume: 1300 },
      { time: "8:35 PM", price: 247800, volume: 1450 },
      { time: "8:45 PM", price: 246000, volume: 1200 },
      { time: "8:55 PM", price: 248500, volume: 1500 },
      { time: "9:05 PM", price: 247200, volume: 1350 },
      { time: "9:15 PM", price: 249000, volume: 1400 },
      { time: "9:25 PM", price: 248000, volume: 1250 },
      { time: "9:35 PM", price: 250500, volume: 1550 },
      { time: "9:45 PM", price: 249800, volume: 1300 },
      { time: "9:55 PM", price: 252000, volume: 1600 },
      { time: "10:05 PM", price: 251200, volume: 1400 },
      { time: "10:15 PM", price: 253500, volume: 1700 },
      { time: "10:25 PM", price: 252800, volume: 1450 },
      { time: "10:35 PM", price: 254000, volume: 1650 },
      { time: "10:45 PM", price: 253200, volume: 1500 },
      { time: "10:55 PM", price: 255000, volume: 1800 },
    ],
    "1D": [
      { time: "12:00 AM", price: 240000, volume: 5000 },
      { time: "3:00 AM", price: 238500, volume: 3200 },
      { time: "6:00 AM", price: 241000, volume: 4500 },
      { time: "9:00 AM", price: 243500, volume: 6200 },
      { time: "12:00 PM", price: 245000, volume: 7800 },
      { time: "3:00 PM", price: 247500, volume: 8500 },
      { time: "6:00 PM", price: 250000, volume: 9200 },
      { time: "9:00 PM", price: 252500, volume: 8800 },
      { time: "11:59 PM", price: 255000, volume: 7500 },
    ],
    "1W": [
      { time: "Mon", price: 240000, volume: 25000 },
      { time: "Tue", price: 242500, volume: 28000 },
      { time: "Wed", price: 245000, volume: 32000 },
      { time: "Thu", price: 247500, volume: 35000 },
      { time: "Fri", price: 250000, volume: 38000 },
      { time: "Sat", price: 252500, volume: 30000 },
      { time: "Sun", price: 255000, volume: 28000 },
    ],
    "1M": [
      { time: "Week 1", price: 240000, volume: 120000 },
      { time: "Week 2", price: 245000, volume: 135000 },
      { time: "Week 3", price: 250000, volume: 150000 },
      { time: "Week 4", price: 255000, volume: 165000 },
    ],
  };

  const currentData = mockData[selectedTimeRange];
  const currentPrice = currentData[currentData.length - 1]?.price || 255000;
  const previousPrice = currentData[0]?.price || 240000;
  const priceChange = ((currentPrice - previousPrice) / previousPrice) * 100;
  const isPositive = priceChange >= 0;

  const formatPrice = (price) => {
    return `₹ ${price.toLocaleString()}`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <Box
          bg="dark.800"
          p={3}
          borderRadius="lg"
          border="1px solid rgba(255, 255, 255, 0.1)"
          boxShadow="0 4px 12px rgba(0, 0, 0, 0.3)"
        >
          <Text color={textColor} fontSize="sm" fontFamily="Space Mono, monospace">
            Time: {label}
          </Text>
          <Text color="accent.teal" fontSize="sm" fontFamily="Space Mono, monospace">
            Price: {formatPrice(data.price)}
          </Text>
          <Text color="dark.300" fontSize="xs" fontFamily="Space Mono, monospace">
            Volume: {data.volume.toLocaleString()}
          </Text>
        </Box>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
    >
      <CustomCard w="100%" maxW="100%">
        <Flex justify="space-between" align="start" w="100%">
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
                    color={textColor}
                    fontFamily="Sora, sans-serif"
                  >
                    {formatPrice(currentPrice)}
                  </Text>{" "}
                  <HStack fontWeight="medium" color={isPositive ? "accent.teal" : "accent.orange"}>
                    <Icon as={BsArrowUpRight} transform={isPositive ? "none" : "rotate(180deg)"} />
                    <Text fontSize="sm" fontWeight="medium" fontFamily="Space Mono, monospace">
                      {isPositive ? "+" : ""}{priceChange.toFixed(2)}%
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
        <Flex justify="space-between" align="center" mt="3">
          <Box></Box>
          <HStack spacing={1}>
            {["1H", "1D", "1W", "1M"].map((tab) => (
              <Button
                key={tab}
                size="sm"
                variant={selectedTimeRange === tab ? "primary" : "secondary"}
                fontSize="xs"
                px={3}
                py={1}
                h="auto"
                minW="auto"
                fontFamily="Space Mono, monospace"
                fontWeight="medium"
                onClick={() => setSelectedTimeRange(tab)}
                _hover={{
                  bg: selectedTimeRange === tab ? "accent.teal" : "rgba(255, 255, 255, 0.1)",
                  color: "white",
                }}
                transition="all 0.2s ease"
              >
                {tab}
              </Button>
            ))}
          </HStack>
        </Flex>
        <motion.div
          key={selectedTimeRange}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Box 
            h={{
              base: "160px",
              md: "180px",
            }} 
            mt="0.5rem" 
            position="relative"
          >
            {hoveredPoint && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  zIndex: 10,
                }}
              >
                <Box
                  bg="dark.800"
                  p={2}
                  borderRadius="md"
                  border="1px solid rgba(255, 255, 255, 0.1)"
                  boxShadow="0 4px 12px rgba(0, 0, 0, 0.3)"
                >
                  <Text color="accent.teal" fontSize="sm" fontFamily="Space Mono, monospace">
                    {formatPrice(hoveredPoint.price)}
                  </Text>
                </Box>
              </motion.div>
            )}
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={currentData}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis 
                  dataKey="time" 
                  stroke="rgba(255, 255, 255, 0.5)"
                  fontSize={10}
                  fontFamily="Space Mono, monospace"
                  tick={{ fontSize: 10 }}
                />
                <YAxis 
                  stroke="rgba(255, 255, 255, 0.5)"
                  fontSize={10}
                  fontFamily="Space Mono, monospace"
                  tick={{ fontSize: 10 }}
                  tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                  width={50}
                  domain={['dataMin - 10000', 'dataMax + 10000']}
                />
                <RechartsTooltip content={<CustomTooltip />} />
                <ReferenceLine 
                  y={currentPrice} 
                  stroke="rgba(255, 255, 255, 0.3)" 
                  strokeDasharray="5 5"
                  strokeWidth={1}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke="#8B5CF6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorPrice)"
                  dot={{ fill: "#8B5CF6", strokeWidth: 1, r: 3 }}
                  activeDot={{ 
                    r: 5, 
                    fill: "#00D4AA", 
                    stroke: "#00D4AA", 
                    strokeWidth: 2,
                    style: { filter: "drop-shadow(0 0 4px rgba(0, 212, 170, 0.6))" }
                  }}
                  onMouseEnter={(data) => setHoveredPoint(data)}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Box>
        </motion.div>
      </CustomCard>
    </motion.div>
  );
};

export default PriceSection;
