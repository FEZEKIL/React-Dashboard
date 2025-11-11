import { motion } from 'framer-motion';

const SkeletonLoader = () => {
  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Weather Card Skeleton */}
      <motion.div
        className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl max-w-lg mx-auto border border-white/20"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="animate-pulse">
          <div className="h-8 bg-white/20 rounded-lg w-3/4 mx-auto mb-6"></div>
          <div className="flex items-center justify-center mb-6">
            <div className="w-24 h-24 bg-white/20 rounded-full mr-6"></div>
            <div>
              <div className="h-16 bg-white/20 rounded-lg w-32 mb-2"></div>
              <div className="h-6 bg-white/20 rounded-lg w-24"></div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="h-16 bg-white/20 rounded-2xl"></div>
            <div className="h-16 bg-white/20 rounded-2xl"></div>
          </div>
          <div className="h-16 bg-white/20 rounded-2xl"></div>
        </div>
      </motion.div>

      {/* Weather Details Skeleton */}
      <motion.div
        className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl max-w-4xl mx-auto border border-white/20"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="animate-pulse">
          <div className="h-8 bg-white/20 rounded-lg w-1/4 mx-auto mb-6"></div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="h-24 bg-white/20 rounded-2xl"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 + i * 0.1 }}
              ></motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SkeletonLoader;
