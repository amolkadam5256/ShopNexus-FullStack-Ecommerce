import React, { useState, useEffect } from 'react';

const MainCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const slides = [
    {
      number: "01",
      title: "Summer Collection",
      description: "Discover the latest trends in summer fashion with up to 50% off.",
      buttonText: "Shop Now",
      gradient: "from-amber-500 to-orange-500",
      image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1173&q=80",
      offer: "50% OFF"
    },
    {
      number: "02",
      title: "Electronics Sale",
      description: "Cutting-edge gadgets and electronics with exclusive deals.",
      buttonText: "Explore Deals",
      gradient: "from-blue-600 to-purple-600",
      image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1021&q=80",
      offer: "FREE DELIVERY"
    },
    {
      number: "03",
      title: "Home Essentials",
      description: "Transform your living space with our premium collection.",
      buttonText: "Discover",
      gradient: "from-emerald-500 to-teal-600",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=958&q=80",
      offer: "NEW ARRIVALS"
    },
    {
      number: "04",
      title: "Fitness Gear",
      description: "Premium equipment for your health and wellness journey.",
      buttonText: "Get Fit",
      gradient: "from-rose-500 to-pink-600",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      offer: "30% OFF"
    },
    {
      number: "05",
      title: "Beauty Products",
      description: "Enhance your natural beauty with our premium range.",
      buttonText: "Explore Products",
      gradient: "from-violet-500 to-fuchsia-500",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1180&q=80",
      offer: "BUY 1 GET 1"
    }
  ];

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (slideIndex) => {
    setCurrentIndex(slideIndex);
  };

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 5000);
    
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] overflow-hidden rounded-none md:rounded-2xl shadow-lg md:shadow-2xl mx-auto">
      {/* Slide */}
      <div 
        className="w-full h-full transition-all duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        <div className="flex w-full h-full">
          {slides.map((slide, index) => (
            <div 
              key={index}
              className={`min-w-full h-full relative flex-shrink-0 bg-gradient-to-br ${slide.gradient}`}
            >
              {/* Background Image with Overlay */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-20"
                style={{ backgroundImage: `url(${slide.image})` }}
              ></div>
              
              {/* Content */}
              <div className="relative flex flex-col items-center justify-center h-full text-center text-black p-4 sm:p-6 md:p-8">
                {/* Offer Badge */}
                <div className="absolute top-4 right-4 bg-white text-gray-800 px-3 py-1 rounded-full text-xs sm:text-sm font-bold shadow-lg animate-pulse">
                  {slide.offer}
                </div>
                
                <div className="text-xl sm:text-2xl md:text-4xl font-bold opacity-70 mb-2 sm:mb-4">{slide.number}</div>
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6 px-2">{slide.title}</h2>
                <p className="text-sm sm:text-base md:text-xl max-w-2xl mb-4 sm:mb-6 md:mb-8 opacity-90 px-4">
                  {slide.description}
                </p>
                <button className="bg-white bg-opacity-20 backdrop-blur-md border border-white border-opacity-30 text-black px-6 py-2 sm:px-8 sm:py-3 rounded-full font-semibold transition-all duration-300 hover:bg-opacity-30 hover:scale-105 text-sm sm:text-base">
                  {slide.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Navigation Arrows */}
      <button 
        className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-white bg-opacity-20 backdrop-blur-md border border-white border-opacity-30 flex items-center justify-center text-black transition-all duration-300 hover:bg-opacity-30 hover:scale-110 z-10"
        onClick={goToPrevious}
        aria-label="Previous slide"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      
      <button 
        className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-white bg-opacity-20 backdrop-blur-md border border-white border-opacity-30 flex items-center justify-center text-black transition-all duration-300 hover:bg-opacity-30 hover:scale-110 z-10"
        onClick={goToNext}
        aria-label="Next slide"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      
      {/* Dots Indicator */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {slides.map((slide, slideIndex) => (
          <button
            key={slideIndex}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full cursor-pointer transition-all duration-300 ${
              slideIndex === currentIndex ? 'bg-white scale-125' : 'bg-white bg-opacity-50'
            }`}
            onClick={() => goToSlide(slideIndex)}
            aria-label={`Go to slide ${slideIndex + 1}`}
          />
        ))}
      </div>
      
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 h-1 bg-white bg-opacity-30 w-full z-10">
        <div 
          className="h-full bg-white transition-all duration-5000 ease-linear"
          style={{ 
            width: currentIndex === slides.length - 1 ? '100%' : `${(currentIndex % slides.length) * (100 / (slides.length - 1))}%`,
            transition: 'width 5s linear'
          }}
        ></div>
      </div>
    </div>
  );
};

export default MainCarousel;