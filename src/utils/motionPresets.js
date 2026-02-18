export const dropdownMotion = {
  initial: { opacity: 0, y: 10 },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
    },
  },
  leave: {
    opacity: 0,
    y: 10,
    transition: { duration: 0.15 },
  },
};
