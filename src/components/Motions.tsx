'use client';

import { motion } from 'framer-motion';

export default function Motions() {
  return (
    <motion.div
      style={{
        height: '100px',
        width: '100px',
        background: '#8b5cf6',
        margin: '5rem auto',
        borderRadius: '20px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        fontWeight: 'bold',
      }}
      animate={{ scale: 1.5 }} 
      transition={{ duration: 1, repeat: Infinity, repeatType: 'mirror' }}
    >
     <p className='p-4'> Hello Framer Motion!</p>
    </motion.div>
  );
}