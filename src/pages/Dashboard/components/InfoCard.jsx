import { Tag, Text, useColorModeValue } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { CustomCard } from "../../../chakra/CustomCard";

const InfoCard = ({ imgUrl, text, tagText, inverted }) => {
  const bgColor = useColorModeValue('white', 'dark.900');
  const textColor = useColorModeValue('gray.800', 'white');
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      <CustomCard
        bgColor={inverted ? "accent.purple" : bgColor}
        bgImage={imgUrl}
        bgSize="cover"
        bgRepeat="no-repeat"
        position="relative"
        overflow="hidden"
        w="100%"
        maxW="100%"
        _before={{
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          bg: inverted ? "rgba(139, 92, 246, 0.8)" : "rgba(0, 0, 0, 0.3)",
          zIndex: 1,
        }}
        _after={{
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          bg: "linear-gradient(135deg, rgba(0, 212, 170, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)",
          zIndex: 2,
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          style={{ position: "relative", zIndex: 3 }}
        >
          <Tag
            color={inverted ? "accent.purple" : "white"}
            bg={inverted ? "white" : "accent.teal"}
            borderRadius="full"
            fontFamily="Space Mono, monospace"
            fontWeight="medium"
          >
            {tagText}
          </Tag>
          <Text
            mt="4"
            fontWeight="600"
            textStyle="h5"
            color={inverted ? "white" : textColor}
            fontFamily="Sora, sans-serif"
          >
            {text}
          </Text>
        </motion.div>
      </CustomCard>
    </motion.div>
  );
};

export default InfoCard;
