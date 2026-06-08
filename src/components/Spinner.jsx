import React from 'react';
import { motion } from 'framer-motion';

const Spinner = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-bg-dark z-50">
      <div className="flex flex-col items-center space-y-4">
        {/* Glowing Spinner Ring */}
        <motion.div
          className="w-14 h-14 border-4 border-cyan-400 border-t-transparent rounded-full shadow-glow"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Loading Text */}
        <motion.span
          className="text-slate-400 font-mono text-sm tracking-widest uppercase"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          Loading App...
        </motion.span>
      </div>
    </div>
  );
};

export default Spinner;
