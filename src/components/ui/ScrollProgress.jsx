import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Thin top reading progress bar.
 */
export const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();

    const scaleX = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-0.5 bg-accent z-[100] origin-left"
            style={{ scaleX }}
            aria-hidden="true"
        />
    );
};

export default ScrollProgress;
