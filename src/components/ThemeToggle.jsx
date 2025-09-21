import { IconButton, Icon, useColorModeValue, useColorMode } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { FaSun, FaMoon } from 'react-icons/fa';

const ThemeToggle = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDarkMode = colorMode === 'dark';
  
  const iconColor = useColorModeValue('gray.600', 'white');
  const hoverBg = useColorModeValue('gray.100', 'rgba(255, 255, 255, 0.1)');

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
          <IconButton
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            icon={<Icon as={isDarkMode ? FaSun : FaMoon} />}
            onClick={toggleColorMode}
            bg="transparent"
            color={iconColor}
            _hover={{
              bg: hoverBg,
              color: isDarkMode ? 'yellow.400' : 'blue.500',
            }}
            _active={{
              transform: 'scale(0.95)',
            }}
            _focus={{
              boxShadow: '0 0 0 3px rgba(66, 153, 225, 0.6)',
            }}
            transition="all 0.2s ease"
            borderRadius="full"
            size="md"
            fontSize="16px"
            role="button"
            tabIndex={0}
          />
    </motion.div>
  );
};

export default ThemeToggle;
