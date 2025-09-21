import { IoMdMail } from "react-icons/io";
import { motion } from "framer-motion";
import DashboardLayout from "../../components/DashboardLayout";
import ContactCard from "./components/ContactCard";
import SupportCard from "./components/SupportCard";
import { AiTwotoneMessage } from "react-icons/ai";
import InfoCard from "../Dashboard/components/InfoCard";
import { Stack } from "@chakra-ui/react";
const Support = () => {
  return (
    <DashboardLayout title="Support">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Stack spacing="5rem">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <SupportCard
              icon={IoMdMail}
              leftComponent={<ContactCard />}
              title="Contact Us"
              text=" Have a question or just want to know more? Feel free to reach out to
              us."
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <SupportCard
              icon={AiTwotoneMessage}
              leftComponent={
                <InfoCard
                  inverted={true}
                  tagText="Contact"
                  imgUrl="/grid_bg.svg"
                  text="Learn more about our real estate, mortgage, and  corporate account services"
                />
              }
              title="Live Chat"
              text=" Don't have time to wait for the answer? Chat with us now."
            />
          </motion.div>
        </Stack>
      </motion.div>
    </DashboardLayout>
  );
};

export default Support;
