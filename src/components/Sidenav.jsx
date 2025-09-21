import { Box, HStack, Heading, Icon, Stack, Text, useColorModeValue } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { RxDashboard } from "react-icons/rx";
import { BsArrowDownUp } from "react-icons/bs";
import { BiSupport } from "react-icons/bi";
import { Link, useLocation } from "react-router-dom";
const Sidenav = () => {
  const location = useLocation();
  const bgColor = useColorModeValue('rgba(255, 255, 255, 0.8)', 'rgba(26, 26, 29, 0.3)');
  const textColor = useColorModeValue('gray.800', 'white');
  const inactiveColor = useColorModeValue('gray.600', 'dark.300');
  const borderColor = useColorModeValue('rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.1)');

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
        bg={bgColor}
        backdropFilter="blur(20px)"
        justify="space-between"
        boxShadow={{
          base: "none",
          lg: "0 8px 32px rgba(0, 0, 0, 0.3)",
        }}
        w={{
          base: "16rem",
          lg: "16rem",
        }}
        h="100vh"
        borderRight={`1px solid ${borderColor}`}
      >
        <Box>
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Heading 
              textAlign="center" 
              fontSize={{
                base: "16px",
                md: "18px",
                lg: "20px",
              }} 
              as="h1" 
              pt="3.5rem"
              color={textColor}
              fontFamily="Sora, sans-serif"
              fontWeight="600"
            >
              @JUSPAY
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
                    bg={isActiveLink(nav.link) 
                      ? useColorModeValue("rgba(0, 212, 170, 0.1)", "rgba(0, 212, 170, 0.2)")
                      : "transparent"
                    }
                    color={isActiveLink(nav.link) 
                      ? useColorModeValue("teal.600", "accent.teal")
                      : inactiveColor
                    }
                    borderRadius="10px"
                    py="3"
                    px="4"
                    mb="2"
                    role="menuitem"
                    tabIndex={0}
                    aria-current={isActiveLink(nav.link) ? "page" : undefined}
                    aria-label={`Navigate to ${nav.text}`}
                    _hover={{
                      bg: isActiveLink(nav.link) 
                        ? useColorModeValue("rgba(0, 212, 170, 0.15)", "rgba(0, 212, 170, 0.25)")
                        : useColorModeValue("rgba(0, 0, 0, 0.08)", "rgba(255, 255, 255, 0.1)"),
                      color: isActiveLink(nav.link) 
                        ? useColorModeValue("teal.600", "accent.teal")
                        : textColor,
                      transform: "translateX(5px)",
                    }}
                    transition="all 0.2s ease"
                    border={isActiveLink(nav.link) 
                      ? useColorModeValue("1px solid rgba(0, 212, 170, 0.3)", "1px solid rgba(0, 212, 170, 0.3)")
                      : "1px solid transparent"
                    }
                    boxShadow={isActiveLink(nav.link) 
                      ? useColorModeValue("0 2px 8px rgba(0, 212, 170, 0.15)", "0 2px 8px rgba(0, 212, 170, 0.1)")
                      : "none"
                    }
                  >
                    <Icon as={nav.icon} />
                    <Text fontSize={{
                      base: "12px",
                      md: "13px",
                      lg: "14px",
                    }} fontWeight="medium" fontFamily="Space Mono, monospace">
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
                bg={isActiveLink("/support") 
                  ? useColorModeValue("rgba(0, 212, 170, 0.1)", "rgba(0, 212, 170, 0.2)")
                  : "transparent"
                }
                color={isActiveLink("/support") 
                  ? useColorModeValue("teal.600", "accent.teal")
                  : inactiveColor
                }
                role="menuitem"
                tabIndex={0}
                aria-current={isActiveLink("/support") ? "page" : undefined}
                aria-label="Navigate to Support"
                _hover={{
                  bg: isActiveLink("/support") 
                    ? useColorModeValue("rgba(0, 212, 170, 0.15)", "rgba(0, 212, 170, 0.25)")
                    : useColorModeValue("rgba(0, 0, 0, 0.08)", "rgba(255, 255, 255, 0.1)"),
                  color: isActiveLink("/support") 
                    ? useColorModeValue("teal.600", "accent.teal")
                    : textColor,
                  transform: "translateX(5px)",
                }}
                transition="all 0.2s ease"
                border={isActiveLink("/support") 
                  ? useColorModeValue("1px solid rgba(0, 212, 170, 0.3)", "1px solid rgba(0, 212, 170, 0.3)")
                  : "1px solid transparent"
                }
                boxShadow={isActiveLink("/support") 
                  ? useColorModeValue("0 2px 8px rgba(0, 212, 170, 0.15)", "0 2px 8px rgba(0, 212, 170, 0.1)")
                  : "none"
                }
              >
                <Icon as={BiSupport} />
                <Text fontSize={{
                  base: "12px",
                  md: "13px",
                  lg: "14px",
                }} fontWeight="medium" fontFamily="Space Mono, monospace">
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
