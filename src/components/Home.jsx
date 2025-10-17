import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const images = [
  { src: "https://miro.medium.com/v2/resize:fit:1000/1*TpAfeJbo1UQQTwor9lpc0g.jpeg", caption: "You are not alone in this." },
  { src: "https://idsb.tmgrup.com.tr/ly/uploads/images/2021/01/12/85145.jpg", caption: "Life's struggles are real." },
  { src: "https://thescriptlab.com/wp-content/uploads/2018/05/stella-768x402.jpg", caption: "Take a deep breath." },
  { src: "https://todaysparent.mblycdn.com/tp/resized/2019/09/1600x1200/mom-rage-is-a-real-thing-heres-how-to-deal-with-it-1280x960.jpg", caption: "Express yourself freely." },
];

const Home = () => {
  const navigate = useNavigate();
  const [vents, setVents] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}/api/vent`)
      .then((res) => res.json())
      .then((data) => setVents(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    const updateItemsToShow = () => {
      if (window.innerWidth < 640) {
        setItemsToShow(1);
      } else if (window.innerWidth < 1024) {
        setItemsToShow(2);
      } else {
        setItemsToShow(3);
      }
    };

    updateItemsToShow();
    window.addEventListener("resize", updateItemsToShow);
    return () => window.removeEventListener("resize", updateItemsToShow);
  }, []);

  useEffect(() => {
    if (vents.length > 0 && !isPaused) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % vents.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [vents, isPaused]);

  useEffect(() => {
    if (!isPaused) {
      const imageInterval = setInterval(() => {
        setCurrentImage((prevIndex) => (prevIndex + 1) % images.length);
      }, 3000);
      return () => clearInterval(imageInterval);
    }
  }, [isPaused]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % vents.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + vents.length) % vents.length);
  };

  const nextImage = () => {
    setCurrentImage((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {/* Hero Section */}
      <header className="flex flex-col items-center justify-center text-center h-screen px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gradient">
          Vent Your Frustrations
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-2xl">
          A safe place to express your anger, frustrations, and emotions anonymously. Let it all out!
        </p>
        <a
          onClick={()=>navigate('/vent')}
          className="mt-6 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg text-lg font-semibold transition cursor-pointer"
        >
          Start Venting
        </a>
      </header>

      {/* 🌟 New Image Section with Animations */}
      <section className="py-16 flex flex-col items-center justify-center relative">
        <h2 className="text-3xl font-bold text-center mb-6">🌅 Express Your Feelings</h2>
        <div className="relative w-full max-w-3xl mx-auto">
          <motion.img
            key={images[currentImage].src}
            src={images[currentImage].src}
            alt="Emotional Expression"
            className="w-full rounded-lg shadow-lg border border-gray-700"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1 }}
          />
          <p className="mt-4 text-gray-400 text-center italic ">
            {images[currentImage].caption}
          </p>

          {/* Navigation Arrows */}
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-700 p-3 rounded-full shadow-lg hover:bg-gray-600 transition"
          >
            <ArrowLeft size={24} />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-700 p-3 rounded-full shadow-lg hover:bg-gray-600 transition"
          >
            <ArrowRight size={24} />
          </button>
        </div>
      </section>


      {/* 🔥 Trending Frustrations with Smooth Animation */}
      <section className="py-16 px-6 relative">
        <h2 className="text-3xl font-bold text-center">🔥 Trending Frustrations</h2>

        <div
          className="relative max-w-4xl mx-auto mt-8 flex justify-center items-center overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="flex space-x-4">
            <AnimatePresence mode="popLayout">
              {vents.length > 0 &&
                Array.from({ length: itemsToShow }).map((_, offset) => {
                  const index = (currentIndex + offset) % vents.length;
                  return (
                    <motion.div
                      key={vents[index]._id}
                      className="p-6 bg-opacity-30 backdrop-blur-md border border-gray-600 rounded-xl shadow-lg w-full sm:w-1/2 lg:w-1/3 text-center"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    >
                      <p className="text-lg italic">“{vents[index].text}”</p>
                      <span className="block text-sm text-gray-400 mt-2">
                        {new Date(vents[index].time).toLocaleString()}
                      </span>
                    </motion.div>
                  );
                })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      
      {/* CTA Section */}
      <section className="bg-gray-800 py-16 text-center">
        <h2 className="text-3xl font-bold">Need to Vent More?</h2>
        <p className="mt-2 text-gray-300">Share your frustrations anonymously and feel lighter.</p>
        <a
          onClick={()=>navigate('/vent')}
          className="mt-6 inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-semibold transition cursor-pointer"
        >
          Vent Now
        </a>
      </section>
    </div>
  );
};

export default Home;
