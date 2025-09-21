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
} from "@chakra-ui/react";
import React from "react";

const ContactCard = () => {
  return (
    <Card 
      p="6" 
      borderRadius="1rem"
      bg="dark.900"
      className="card-gradient"
      border="1px solid rgba(255, 255, 255, 0.1)"
      boxShadow="0 8px 32px rgba(0, 0, 0, 0.3)"
    >
      <Stack spacing={6}>
        <Text 
          fontWeight="medium" 
          fontSize="sm"
          color="dark.300"
          fontFamily="Space Mono, monospace"
        >
          You will receive response within 24 hours of time of submit.
        </Text>

        <HStack
          flexDir={{
            base: "column",
            md: "row",
          }}
        >
          <FormControl>
            <FormLabel color="dark.300" fontFamily="Space Mono, monospace">Name</FormLabel>
            <Input 
              placeholder="Enter Your Name.." 
              bg="dark.800"
              border="1px solid rgba(255, 255, 255, 0.1)"
              color="white"
              fontFamily="Space Mono, monospace"
              _placeholder={{ color: "dark.400" }}
              _focus={{ borderColor: "accent.teal" }}
            />
          </FormControl>
          <FormControl>
            <FormLabel color="dark.300" fontFamily="Space Mono, monospace">Surename</FormLabel>
            <Input 
              placeholder="Enter Your Surename.." 
              bg="dark.800"
              border="1px solid rgba(255, 255, 255, 0.1)"
              color="white"
              fontFamily="Space Mono, monospace"
              _placeholder={{ color: "dark.400" }}
              _focus={{ borderColor: "accent.teal" }}
            />
          </FormControl>
        </HStack>
        <FormControl>
          <FormLabel color="dark.300" fontFamily="Space Mono, monospace">Email</FormLabel>
          <Input 
            type="email" 
            placeholder="Enter Your Email.." 
            bg="dark.800"
            border="1px solid rgba(255, 255, 255, 0.1)"
            color="white"
            fontFamily="Space Mono, monospace"
            _placeholder={{ color: "dark.400" }}
            _focus={{ borderColor: "accent.teal" }}
          />
        </FormControl>
        <FormControl>
          <FormLabel color="dark.300" fontFamily="Space Mono, monospace">Message</FormLabel>
          <Textarea 
            placeholder="Enter Your Message.." 
            bg="dark.800"
            border="1px solid rgba(255, 255, 255, 0.1)"
            color="white"
            fontFamily="Space Mono, monospace"
            _placeholder={{ color: "dark.400" }}
            _focus={{ borderColor: "accent.teal" }}
          />
        </FormControl>
        <Checkbox defaultChecked colorScheme="teal">
          <Text fontSize="xs" color="dark.300" fontFamily="Space Mono, monospace">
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
          >
            Send a Message
          </Button>
          <Button 
            fontSize="sm" 
            variant="secondary"
            fontFamily="Space Mono, monospace"
          >
            Book a Meeting
          </Button>
        </Stack>
      </Stack>
    </Card>
  );
};

export default ContactCard;
