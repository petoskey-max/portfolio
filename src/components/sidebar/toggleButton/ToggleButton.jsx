import { TiThMenu } from "react-icons/ti";
import { motion } from "framer-motion";
const ToggleButton = ({ setOpen }) => {
  return (
    <motion.button onClick={() => setOpen((prev) => !prev)}>
      <TiThMenu className="icons" />
    </motion.button>
  );
};

export default ToggleButton;
