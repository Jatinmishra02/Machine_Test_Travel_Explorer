import { motion } from 'framer-motion';

const SkeletonLoader = ({ className = '' }) => {
  return (
    <motion.div
      className={`skeleton-loader ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="skeleton-shimmer"></div>
    </motion.div>
  );
};

export default SkeletonLoader;

