import {
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Heading,
  Icon,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaBars, FaUserTie } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";
const TopNav = ({ title, onOpen }) => {
  const bgColor = useColorModeValue('rgba(255, 255, 255, 0.8)', 'rgba(26, 26, 29, 0.3)');
  const textColor = useColorModeValue('gray.800', 'white');
  const borderColor = useColorModeValue('rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.1)');
  const menuBg = useColorModeValue('white', 'dark.800');
  const menuBorder = useColorModeValue('rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.1)');
  
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Box px="4" bg={bgColor} backdropFilter="blur(20px)" borderBottom={`1px solid ${borderColor}`}>
        <HStack maxW="70rem" h="16" justify="space-between" mx="auto">
          <Icon
            as={FaBars}
            onClick={onOpen}
            display={{
              base: "block",
              lg: "none",
            }}
            color={textColor}
            cursor="pointer"
            _hover={{ color: "accent.teal" }}
            transition="color 0.2s ease"
          />
          <Heading 
            fontWeight="600" 
            fontSize="28px" 
            color={textColor}
            fontFamily="Sora, sans-serif"
          >
            {title}
          </Heading>

          <HStack spacing="3">
            <ThemeToggle />
            <Menu>
            <MenuButton
              as={motion.div}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon 
                as={FaUserTie} 
                fontSize="24px" 
                color={textColor}
                _hover={{ color: "accent.teal" }}
                transition="color 0.2s ease"
              />
            </MenuButton>
            <MenuList bg={menuBg} border={`1px solid ${menuBorder}`}>
              <MenuItem 
                bg="transparent" 
                color={textColor} 
                _hover={{ bg: useColorModeValue("rgba(0, 0, 0, 0.1)", "rgba(255, 255, 255, 0.1)") }}
                fontFamily="Space Mono, monospace"
              >
                Logout
              </MenuItem>
              <MenuItem 
                bg="transparent" 
                color={textColor} 
                _hover={{ bg: useColorModeValue("rgba(0, 0, 0, 0.1)", "rgba(255, 255, 255, 0.1)") }}
                fontFamily="Space Mono, monospace"
              >
                Support
              </MenuItem>
            </MenuList>
          </Menu>
          </HStack>
        </HStack>
      </Box>
    </motion.div>
  );
};

export default TopNav;
