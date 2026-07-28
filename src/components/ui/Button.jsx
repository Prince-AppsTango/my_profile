import { motion } from "framer-motion";
import { cn } from "../../lib/cn";

const variants = {
  primary:
    "bg-volt text-ink hover:bg-volt-dim border border-transparent",
  secondary:
    "bg-surface text-paper border border-line hover:border-mute",
  outline:
    "bg-transparent text-paper border border-line hover:border-volt hover:text-volt",
  ghost: "bg-transparent text-mute hover:text-paper border border-transparent",
};

/**
 * UI interaction primitive — Motion for hover/tap only.
 */
const Button = ({ children, className, variant = "primary", as = "button", href, ...props }) => {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors md:text-base",
    variants[variant],
    className,
  );

  if (as === "a" || href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={classes}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={classes}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;