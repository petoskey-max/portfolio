import "./contact.scss"
import {motion} from "framer-motion"

const variants={
    initial:{
        y:500,
        opacity:0
    },
    animate:{
        y:0,
        opacity:1,
        transition:{
            duration:0.5,
            staggerChildren:0.1,
        }
    }
}

const Contact = () => {
  return (
    <motion.div className="contact" variants={variants} initial="initial" whileInView={"animate"}>
        <motion.div className="textContainer" variants={variants}>
            <motion.h1 variants={variants}>Let`s get in touch </motion.h1>
            <motion.div className="item" variants={variants}>
                <h2>Mail</h2>
                <span>ayokunnumimekusi@gmail.com</span>
            </motion.div>
            <motion.div className="item">
                <h2>Address</h2>
                <span>Akure Ondo state Nigeria.</span>
            </motion.div>
            <motion.div className="item">
                <h2>Phone</h2>
                <span>+234 814 250 6007</span>
            </motion.div>
        </motion.div>
        <div className="formContainer">
            {/* NOTE: To make this fully functional, sign up at formspree.io and replace YOUR_FORM_ID with your custom endpoint ID */}
            <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
                <input type="text" name="name" required placeholder="Name"/><br/>
                <input type="email" name="email" required placeholder="Email Address"/><br/>
                <textarea name="message" rows={8} placeholder="Message" required/>
                <button type="submit">Submit</button>
            </form>
        </div>
    </motion.div>
  )
}

export default Contact