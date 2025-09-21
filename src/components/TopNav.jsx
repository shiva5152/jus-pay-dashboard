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
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaBars, FaUserTie } from "react-icons/fa";
const TopNav = ({ title, onOpen }) => {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Box px="4" bg="dark.900" className="card-gradient" borderBottom="1px solid rgba(255, 255, 255, 0.1)">
        <HStack maxW="70rem" h="16" justify="space-between" mx="auto">
          <Icon
            as={FaBars}
            onClick={onOpen}
            display={{
              base: "block",
              lg: "none",
            }}
            color="white"
            cursor="pointer"
            _hover={{ color: "accent.teal" }}
            transition="color 0.2s ease"
          />
          <Heading 
            fontWeight="600" 
            fontSize="28px" 
            color="white"
            fontFamily="Sora, sans-serif"
          >
            {title}
          </Heading>

          <Menu>
            <MenuButton
              as={motion.div}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon 
                as={FaUserTie} 
                fontSize="24px" 
                color="white"
                _hover={{ color: "accent.teal" }}
                transition="color 0.2s ease"
              />
            </MenuButton>
            <MenuList bg="dark.800" border="1px solid rgba(255, 255, 255, 0.1)">
              <MenuItem 
                bg="transparent" 
                color="white" 
                _hover={{ bg: "rgba(255, 255, 255, 0.1)" }}
                fontFamily="Space Mono, monospace"
              >
                Logout
              </MenuItem>
              <MenuItem 
                bg="transparent" 
                color="white" 
                _hover={{ bg: "rgba(255, 255, 255, 0.1)" }}
                fontFamily="Space Mono, monospace"
              >
                Support
              </MenuItem>
            </MenuList>
          </Menu>
        </HStack>
      </Box>
    </motion.div>
  );
};

export default TopNav;
