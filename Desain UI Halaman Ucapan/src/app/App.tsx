import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import fotoR from '../assets/foto-r.jpg';

const pages = [
  {
    id: 1,
    title: '',
    subtitle: '',
    message: `To the person
with good hearts,
one day you'll get what
you deserve.`,
    decoration: '',
    centerText: true
  },
  {
    id: 2,
    title: '',
    subtitle: '',
    message: `I hope you get everything you ever wanted,
every little thing you used to dream about.
I still wish you the happiness
you were always searching for`,
    decoration: '',
    centerText: true
  },
  {
    id: 3,
    title: '',
    subtitle: '',
    message: `and if the world ever makes
your doubt your worth,
i hope you remember
that somewhere, someone
silently prays for your
peace, and that person is me`,
    decoration: '',
    centerText: true
  },
  {
    id: 4,
    title: '',
    subtitle: '',
    message: `I pray that something so
beautiful happens to you, that
you forget everything that has
ever hurt you.`,
    decoration: '🌷',
    centerText: true
  },
  {
    id: 5,
    title: 'Happy Birthday',
    subtitle: `Maybe I act like don't care, but honestly
I really care about everything.
No matter what you think about yourself,
you're still the sweetest, greatest
and most amazing person in my eyes`,
    message: '',
    decoration: '🎂',
    hasPhoto: true
  }
];

// Animated floating hearts background
const FloatingHearts = () => {
  const hearts = Array.from({ length: 15 }, (_, i) => i);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {hearts.map((i) => (
        <motion.div
          key={i}
          className="absolute text-pink-200/20"
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 20 + 10}px`,
          }}
          initial={{ y: '100vh', opacity: 0 }}
          animate={{
            y: '-20vh',
            opacity: [0, 0.6, 0],
            x: [0, Math.random() * 100 - 50, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 15,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'linear',
          }}
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
};

// Animated gradient background
const AnimatedBackground = () => {
  return (
    <>
      <motion.div
        className="fixed inset-0 bg-gradient-to-br from-rose-900 via-red-800 to-rose-950"
        animate={{
          background: [
            'linear-gradient(to bottom right, #881337, #991b1b, #881337)',
            'linear-gradient(to bottom right, #991b1b, #7f1d1d, #881337)',
            'linear-gradient(to bottom right, #881337, #991b1b, #7f1d1d)',
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
      />
      <FloatingHearts />
    </>
  );
};

// Spiral notebook binding
const NotebookSpiral = () => {
  const spirals = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div className="absolute left-8 top-0 bottom-0 flex flex-col justify-evenly items-center py-12 z-10">
      {spirals.map((i) => (
        <motion.div
          key={i}
          className="w-6 h-6 rounded-full border-4 border-gray-300/80"
          initial={{ scale: 0, rotate: 0 }}
          animate={{ scale: 1, rotate: 360 }}
          transition={{
            delay: i * 0.05,
            duration: 0.6,
            ease: 'backOut',
          }}
        />
      ))}
    </div>
  );
};

// Party Hat SVG Component
const PartyHat = () => {
  return (
    <svg width="100" height="120" viewBox="0 0 100 120" fill="none">
      {/* Hat cone */}
      <path
        d="M50 10 L90 100 L10 100 Z"
        fill="#dc2626"
        stroke="#991b1b"
        strokeWidth="2"
      />

      {/* White stripes */}
      <path d="M50 10 L82 85 L18 85 Z" fill="white" fillOpacity="0.3" />
      <path d="M50 30 L74 85 L26 85 Z" fill="#dc2626" />
      <path d="M50 50 L66 85 L34 85 Z" fill="white" fillOpacity="0.3" />

      {/* Pom pom */}
      <circle cx="50" cy="10" r="8" fill="#1f2937" />
      <circle cx="50" cy="10" r="6" fill="#374151" />

      {/* Hat brim */}
      <ellipse cx="50" cy="100" rx="42" ry="8" fill="#7f1d1d" />
    </svg>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const currentPageData = pages[currentPage]!;

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      <AnimatedBackground />

      <div className="relative z-20 min-h-screen flex flex-col">
        <NotebookSpiral />

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center px-4 py-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="max-w-3xl w-full"
            >
              {/* Card Container */}
              <div className="relative">
                {/* Vintage Paper Effect */}
                <motion.div
                  initial={{ scale: 0.9, rotate: -2 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="relative bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg shadow-2xl overflow-hidden"
                  style={{
                    clipPath: currentPage === 0
                      ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
                      : 'polygon(2% 0%, 98% 0%, 100% 3%, 100% 97%, 98% 100%, 2% 100%, 0% 97%, 0% 3%)',
                  }}
                >
                  {/* Decorative Border */}
                  <div className="absolute inset-0 border-8 border-white/40 pointer-events-none" />

                  {/* Lace Pattern Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.15 }}
                    transition={{ delay: 0.4 }}
                    className="absolute top-0 left-0 right-0 h-20 bg-repeat-x opacity-10"
                    style={{
                      backgroundImage: 'radial-gradient(circle, #000 20%, transparent 20%)',
                      backgroundSize: '20px 20px',
                    }}
                  />

                  {/* Content */}
                  <div className="relative px-12 py-16 md:px-20 md:py-24">
                    {/* Title */}
                    {currentPageData.title && (
                      <motion.h1
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className={`font-serif mb-4 ${currentPage === 4
                          ? 'text-3xl md:text-4xl text-rose-700 text-right pr-8'
                          : 'text-5xl md:text-7xl text-gray-900'
                          }`}
                        style={{ fontFamily: 'cursive' }}
                      >
                        {currentPageData.title}
                      </motion.h1>
                    )}

                    {/* Subtitle */}
                    {currentPageData.subtitle && (
                      <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7, duration: 0.6 }}
                        className={`text-gray-700 text-sm md:text-base mb-8 ${currentPage === 4
                          ? 'text-right ml-auto max-w-md pr-8'
                          : 'max-w-xs'
                          }`}
                        style={{ whiteSpace: 'pre-line' }}
                      >
                        {currentPageData.subtitle}
                      </motion.p>
                    )}

                    {/* Message */}
                    {currentPageData.message && (
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className={`text-gray-800 text-base md:text-lg leading-relaxed ${currentPageData.centerText
                          ? 'text-center mx-auto max-w-xl'
                          : 'max-w-2xl'
                          }`}
                        style={{ whiteSpace: 'pre-line' }}
                      >
                        {currentPageData.message}
                      </motion.p>
                    )}

                    {/* Decorative Flower */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0, rotate: -180 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ delay: 0.9, duration: 0.8, type: 'spring' }}
                      className="absolute bottom-8 right-8 text-6xl md:text-8xl"
                    >
                      {currentPageData.decoration}
                    </motion.div>

                    {/* Page 1 - Letter decoration */}
                    {currentPage === 0 && (
                      <motion.div
                        initial={{ opacity: 0, rotate: 10, scale: 0.8 }}
                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                        transition={{ delay: 0.9, duration: 0.6 }}
                        className="absolute bottom-8 right-8 text-7xl"
                      >
                        ✉️
                      </motion.div>
                    )}

                    {/* Page 2 - Flowers decoration */}
                    {currentPage === 1 && (
                      <>
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.9, duration: 0.6 }}
                          className="absolute top-8 left-8 text-6xl"
                        >
                          🌸
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 1.1, duration: 0.6 }}
                          className="absolute bottom-12 right-12 text-5xl"
                        >
                          🌺
                        </motion.div>
                      </>
                    )}

                    {/* Page 3 - Rose and balloon decoration */}
                    {currentPage === 2 && (
                      <>
                        <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.9, duration: 0.6 }}
                          className="absolute bottom-8 left-12 text-6xl"
                        >
                          🌹
                        </motion.div>
                      </>
                    )}

                    {/* Page 4 - Tulip decoration */}
                    {currentPage === 3 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0, rotate: -180 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ delay: 0.9, duration: 0.8, type: 'spring' }}
                        className="absolute bottom-12 right-8 text-7xl"
                      >
                        🌷
                      </motion.div>
                    )}

                    {/* Page 5 - Polaroid photo, party hat, and birthday elements */}
                    {currentPage === 4 && (
                      <>
                        {/* Polaroid Photo */}
                        <motion.div
                          initial={{ opacity: 0, rotate: -10, y: 30 }}
                          animate={{ opacity: 1, rotate: -8, y: 0 }}
                          transition={{ delay: 0.8, duration: 0.6 }}
                          className="absolute top-16 left-8 md:left-12 bg-white p-4 shadow-2xl transform"
                          style={{ width: '220px', boxShadow: '0 10px 40px rgba(0,0,0,0.3)' }}
                        >
                          {/* Photo area */}
                          <img
                            src={fotoR}
                            alt="Birthday photo"
                            className="w-full h-40 mb-4 rounded-sm object-cover"
                          />

                          <p className="text-xs text-gray-500 text-center italic font-serif">
                            enjoy your 19 th
                          </p>
                        </motion.div>

                        {/* Party Hat - positioned above center of polaroid */}
                        <motion.div
                          initial={{ opacity: 0, scale: 0, rotate: -180 }}
                          animate={{ opacity: 1, scale: 1, rotate: -15 }}
                          transition={{ delay: 1.0, duration: 0.8, type: 'spring', bounce: 0.5 }}
                          className="absolute top-0 left-20 md:left-24"
                          style={{ transform: 'translateX(-50%)' }}
                        >
                          <PartyHat />
                        </motion.div>

                        {/* Birthday Cake */}
                        <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.2, duration: 0.6 }}
                          className="absolute bottom-8 left-12 text-6xl"
                        >
                          🎂
                        </motion.div>

                        {/* Camera */}
                        <motion.div
                          initial={{ opacity: 0, rotate: 20 }}
                          animate={{ opacity: 1, rotate: 10 }}
                          transition={{ delay: 1.3, duration: 0.6 }}
                          className="absolute bottom-16 right-12 text-5xl"
                        >
                          📷
                        </motion.div>

                        {/* Balloons */}
                        <motion.div
                          initial={{ opacity: 0, y: 60 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.4, duration: 0.8, type: 'spring' }}
                          className="absolute top-32 right-16 text-4xl"
                        >
                          🎈
                        </motion.div>
                      </>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="relative z-30 pb-12 px-8"
        >
          <div className="max-w-3xl mx-auto flex justify-between items-center gap-4">
            {/* Back Button */}
            <motion.button
              onClick={prevPage}
              disabled={currentPage === 0}
              whileHover={{ scale: currentPage === 0 ? 1 : 1.05 }}
              whileTap={{ scale: currentPage === 0 ? 1 : 0.95 }}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${currentPage === 0
                ? 'bg-gray-600/50 text-gray-400 cursor-not-allowed'
                : 'bg-white/90 text-rose-900 hover:bg-white shadow-lg'
                }`}
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </motion.button>

            {/* Page Indicator */}
            <div className="flex gap-2">
              {pages.map((_, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${index === currentPage ? 'bg-white w-8' : 'bg-white/40'
                    }`}
                />
              ))}
            </div>

            {/* Next Button */}
            <motion.button
              onClick={nextPage}
              disabled={currentPage === pages.length - 1}
              whileHover={{ scale: currentPage === pages.length - 1 ? 1 : 1.05 }}
              whileTap={{ scale: currentPage === pages.length - 1 ? 1 : 0.95 }}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${currentPage === pages.length - 1
                ? 'bg-gray-600/50 text-gray-400 cursor-not-allowed'
                : 'bg-white/90 text-rose-900 hover:bg-white shadow-lg'
                }`}
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
