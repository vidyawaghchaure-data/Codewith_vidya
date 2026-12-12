import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <motion.div
          className="availability"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <span></span>
          Available for projects
        </motion.div>

        <h1>
          I build ideas
          <br />
          <span>that feel different.</span>
        </h1>

        <p>
          I'm Vidya — a computer engineering student, developer and
          creator building useful digital experiences, projects and
          solutions.
        </p>

        <div className="hero-actions">
          <motion.a
            href="#projects"
            className="primary-btn"
            whileHover={{ y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore My Work →
          </motion.a>

          <motion.a
            href="#contact"
            className="secondary-btn"
            whileHover={{ y: -4 }}
          >
            Start a Project
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        className="floating-card card-one"
        animate={{ y: [0, -15, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <span>✦</span>
        Creative
      </motion.div>

      <motion.div
        className="floating-card card-two"
        animate={{ y: [0, 12, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <span>⌘</span>
        Developer
      </motion.div>

      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div></div>
      </div>
    </section>
  );
}

export default Hero;