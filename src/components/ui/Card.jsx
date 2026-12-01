import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Clean, accessible surface container with optional button semantics.
 */
export const Card = ({
    children,
    className,
    onClick,
    layoutId,
    initial,
    whileInView,
    whileHover,
    viewport,
    transition,
    ...props
}) => {
    const isClickable = Boolean(onClick);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick?.(e);
        }
    };

    return (
        <motion.div
            layoutId={layoutId}
            initial={initial}
            whileInView={whileInView}
            whileHover={isClickable ? (whileHover || { y: -2, transition: { duration: 0.15 } }) : undefined}
            viewport={viewport}
            transition={transition}
            role={isClickable ? 'button' : 'article'}
            tabIndex={isClickable ? 0 : undefined}
            onClick={onClick}
            onKeyDown={isClickable ? handleKeyDown : undefined}
            className={cn(
                'glass-card',
                isClickable && 'cursor-pointer hover:border-accent/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60',
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
