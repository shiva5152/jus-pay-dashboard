import {
  Card,
  Checkbox,
  FormControl,
  FormLabel,
  HStack,
  Input,
  Box,
  Stack,
  Text,
  Textarea,
  Button,
  useColorModeValue,
} from "@chakra-ui/react";
import React from "react";

const ContactCard = () => {
  const bgColor = useColorModeValue('white', 'dark.900');
  const textColor = useColorModeValue('gray.800', 'white');
  const secondaryTextColor = useColorModeValue('gray.600', 'dark.300');
  const borderColor = useColorModeValue('rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.1)');
  const boxShadow = useColorModeValue('0 8px 32px rgba(0, 0, 0, 0.1)', '0 8px 32px rgba(0, 0, 0, 0.3)');
  const inputBg = useColorModeValue('white', 'dark.800');
  const inputBorder = useColorModeValue('rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.1)');
  
  return (
    <Card 
      p={{
        base: "4",
        md: "5",
      }} 
      borderRadius="1rem"
      bg={bgColor}
      className="card-gradient"
      border={`1px solid ${borderColor}`}
      boxShadow={boxShadow}
      h="full"
      maxH={{
        base: "auto",
        md: "650px",
      }}
    >
      <Stack 
        spacing={{
          base: 4,
          md: 5,
        }} 
        h="full" 
        justify="space-between"
      >
        <Text 
          fontWeight="medium" 
          fontSize={{
            base: "xs",
            md: "sm",
          }}
          color={secondaryTextColor}
          fontFamily="Space Mono, monospace"
        >
          You will receive response within 24 hours of time of submit.
        </Text>

        <HStack
          flexDir={{
            base: "column",
            md: "row",
          }}
          spacing={4}
        >
          <FormControl>
            <FormLabel color={secondaryTextColor} fontFamily="Space Mono, monospace">Name</FormLabel>
            <Input 
              placeholder="Enter Your Name.." 
              bg={inputBg}
              border={`1px solid ${inputBorder}`}
              color={textColor}
              fontFamily="Space Mono, monospace"
              _placeholder={{ color: secondaryTextColor }}
              _focus={{ borderColor: "accent.teal" }}
              aria-required="true"
              aria-describedby="name-help"
              id="name-input"
              size={{
                base: "md",
                md: "lg",
              }}
            />
          </FormControl>
          <FormControl>
            <FormLabel color={secondaryTextColor} fontFamily="Space Mono, monospace">Surename</FormLabel>
            <Input 
              placeholder="Enter Your Surename.." 
              bg={inputBg}
              border={`1px solid ${inputBorder}`}
              color={textColor}
              fontFamily="Space Mono, monospace"
              _placeholder={{ color: secondaryTextColor }}
              _focus={{ borderColor: "accent.teal" }}
            />
          </FormControl>
        </HStack>
        <FormControl>
          <FormLabel color={secondaryTextColor} fontFamily="Space Mono, monospace">Email</FormLabel>
          <Input 
            type="email" 
            placeholder="Enter Your Email.." 
            bg={inputBg}
            border={`1px solid ${inputBorder}`}
            color={textColor}
            fontFamily="Space Mono, monospace"
            _placeholder={{ color: secondaryTextColor }}
            _focus={{ borderColor: "accent.teal" }}
          />
        </FormControl>
        <FormControl>
          <FormLabel color={secondaryTextColor} fontFamily="Space Mono, monospace">Message</FormLabel>
          <Textarea 
            placeholder="Enter Your Message.." 
            bg={inputBg}
            border={`1px solid ${inputBorder}`}
            color={textColor}
            fontFamily="Space Mono, monospace"
            _placeholder={{ color: secondaryTextColor }}
            _focus={{ borderColor: "accent.teal" }}
            minH="120px"
            resize="vertical"
          />
        </FormControl>
        <Checkbox defaultChecked colorScheme="teal">
          <Text fontSize="xs" color={secondaryTextColor} fontFamily="Space Mono, monospace">
            I agree with
            <Box as="span" color="accent.teal">
              {" "}
              Terms & Conditions.
            </Box>
          </Text>
        </Checkbox>
        <Stack>
          <Button 
            fontSize="sm" 
            variant="primary"
            fontFamily="Space Mono, monospace"
            aria-label="Send contact message"
            type="submit"
            _focus={{
              boxShadow: '0 0 0 3px rgba(66, 153, 225, 0.6)',
            }}
          >
            Send a Message
          </Button>
          <Button 
            fontSize="sm" 
            bg={useColorModeValue('gray.200', 'dark.800')}
            color={useColorModeValue('gray.800', 'white')}
            border={`1px solid ${useColorModeValue('rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.1)')}`}
            _hover={{
              bg: useColorModeValue('gray.300', 'dark.700'),
              transform: 'translateY(-1px)',
            }}
            _active={{
              transform: 'translateY(0)',
            }}
            _focus={{
              boxShadow: '0 0 0 3px rgba(66, 153, 225, 0.6)',
            }}
            fontFamily="Space Mono, monospace"
            transition="all 0.2s ease"
            aria-label="Book a meeting"
            type="button"
          >
            Book a Meeting
          </Button>
        </Stack>
      </Stack>
    </Card>
  );
};

export default ContactCard;
