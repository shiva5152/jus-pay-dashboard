import { chakra, useColorModeValue } from "@chakra-ui/react";

export const CustomCard = chakra("div", {
  baseStyle: (props) => ({
    bg: useColorModeValue('white', 'dark.900'),
    borderRadius: "xl", 
    p: "6",
    className: "card-gradient",
    border: useColorModeValue('1px solid rgba(0, 0, 0, 0.2)', '1px solid rgba(255, 255, 255, 0.1)'),
    boxShadow: useColorModeValue('0 8px 32px rgba(0, 0, 0, 0.1)', '0 8px 32px rgba(0, 0, 0, 0.3)'),
  }),
});
