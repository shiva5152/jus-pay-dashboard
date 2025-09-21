import { Box, HStack, Heading, Icon, Stack, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { RxDashboard } from "react-icons/rx";
import { BsArrowDownUp } from "react-icons/bs";
import { BiSupport } from "react-icons/bi";
import { Link, useLocation } from "react-router-dom";
const Sidenav = () => {
  const location = useLocation();

  console.log(location);

  const isActiveLink = (link) => {
    return location.pathname === link;
  };

  const navLinks = [
    {
      icon: RxDashboard,
      text: "Dashboard",
      link: "/",
    },
    {
      icon: BsArrowDownUp,
      text: "Transactions",
      link: "/transactions",
    },
  ];

  return (
    <motion.div
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Stack
        bg="dark.900"
        className="card-gradient"
        justify="space-between"
        boxShadow={{
          base: "none",
          lg: "2xl",
        }}
        w={{
          base: "full",
          lg: "16rem",
        }}
        h="100vh"
        borderRight="1px solid rgba(255, 255, 255, 0.1)"
      >
        <Box>
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Heading 
              textAlign="center" 
              fontSize="20px" 
              as="h1" 
              pt="3.5rem"
              color="white"
              fontFamily="Sora, sans-serif"
              fontWeight="600"
            >
              @DOSOMECODING
            </Heading>
          </motion.div>
          <Box mt="6" mx="3">
            {navLinks.map((nav, index) => (
              <motion.div
                key={nav.text}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              >
                <Link to={nav.link}>
                  <HStack
                    bg={isActiveLink(nav.link) ? "rgba(0, 212, 170, 0.2)" : "transparent"}
                    color={isActiveLink(nav.link) ? "accent.teal" : "dark.300"}
                    borderRadius="10px"
                    py="3"
                    px="4"
                    mb="2"
                    _hover={{
                      bg: "rgba(255, 255, 255, 0.1)",
                      color: "white",
                      transform: "translateX(5px)",
                    }}
                    transition="all 0.2s ease"
                    border={isActiveLink(nav.link) ? "1px solid rgba(0, 212, 170, 0.3)" : "1px solid transparent"}
                  >
                    <Icon as={nav.icon} />
                    <Text fontSize="14px" fontWeight="medium" fontFamily="Space Mono, monospace">
                      {nav.text}
                    </Text>
                  </HStack>
                </Link>
              </motion.div>
            ))}
          </Box>
        </Box>

        <Box mt="6" mx="3" mb="6">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
          >
            <Link to="/support">
              <HStack
                borderRadius="10px"
                py="3"
                px="4"
                bg={isActiveLink("/support") ? "rgba(0, 212, 170, 0.2)" : "transparent"}
                color={isActiveLink("/support") ? "accent.teal" : "dark.300"}
                _hover={{
                  bg: "rgba(255, 255, 255, 0.1)",
                  color: "white",
                  transform: "translateX(5px)",
                }}
                transition="all 0.2s ease"
                border={isActiveLink("/support") ? "1px solid rgba(0, 212, 170, 0.3)" : "1px solid transparent"}
              >
                <Icon as={BiSupport} />
                <Text fontSize="14px" fontWeight="medium" fontFamily="Space Mono, monospace">
                  Support
                </Text>
              </HStack>
            </Link>
          </motion.div>
        </Box>
      </Stack>
    </motion.div>
  );
};

export default Sidenav;
