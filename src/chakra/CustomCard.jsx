import { chakra } from "@chakra-ui/react";

export const CustomCard = chakra("div", {
  baseStyle: { 
    bg: "dark.900", 
    borderRadius: "xl", 
    p: "6",
    className: "card-gradient",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
  },
});
