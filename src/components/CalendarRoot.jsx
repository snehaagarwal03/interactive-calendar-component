import React, { useState, useEffect } from 'react';
import { addMonths, subMonths, startOfMonth, format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { monthThemes, festivals } from '../lib/themeData';
import HeroImage from './HeroImage';
import MonthGrid from './MonthGrid';
import NotesPane from './NotesPane';
import ParticleEffect from './ParticleEffect';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CalendarRoot() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // Start at Jan 2026 as per ideas.md
  const [direction, setDirection] = useState(0); // 1 = next, -1 = prev for animation
  
  // Date Range state
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);

  // Active theme (defaults to month, overriden if holiday clicked)
  const [activeHoliday, setActiveHoliday] = useState(null);

  const activeMonthIndex = currentDate.getMonth();
  
  // Calculate the theme palette. If a holiday is active, use its palette; otherwise, use the month's.
  const baseTheme = monthThemes[activeMonthIndex];
  const theme = activeHoliday ? activeHoliday.palette : baseTheme.palette;

  const nextMonth = () => {
    setDirection(1);
    setCurrentDate(addMonths(currentDate, 1));
    setActiveHoliday(null);
  };

  const prevMonth = () => {
    setDirection(-1);
    setCurrentDate(subMonths(currentDate, 1));
    setActiveHoliday(null);
  };

  // Called from MonthGrid when a date is clicked
  const handleDateSelection = (dateString, isHolidayMatch) => {
    // 1. Theme overriding layer
    if (isHolidayMatch) {
      const mmdd = dateString.substring(5); // extracting MM-dd
      setActiveHoliday(festivals[mmdd]);
    } else {
      setActiveHoliday(null);
    }

    // 2. Date Range Layer
    const dateObj = new Date(dateString);
    if (!startDate) {
      setStartDate(dateObj);
      setEndDate(null);
    } else if (startDate && !endDate) {
      // Ensure end date is after start date
      if (dateObj < startDate) {
        setStartDate(dateObj); // Reset if selecting backward
      } else {
        setEndDate(dateObj);
      }
    } else {
      // Reset range if both selected
      setStartDate(dateObj);
      setEndDate(null);
    }
  };

  // The physics transition for flipping pages like a book roll
  const variants = {
    enter: (direction) => ({
      rotateY: direction > 0 ? 110 : -110,
      z: 400,
      scale: 1.1,
      opacity: 0,
      transformOrigin: "left center",
    }),
    center: {
      rotateY: 0,
      z: 0,
      scale: 1,
      opacity: 1,
      transformOrigin: "left center",
    },
    exit: (direction) => ({
      rotateY: direction < 0 ? 110 : -110,
      z: 400,
      scale: 1.1,
      opacity: 0,
      transformOrigin: "left center",
    })
  };

  return (
    <div 
      className="relative w-full h-[100dvh] flex flex-col md:flex-row overflow-hidden paper-texture perspective-1000 transition-colors duration-700 ease-in-out"
      style={{ backgroundColor: theme.bg || '#ffffff', color: theme.text || '#1f2937' }}
    >
      {/* Particle effect dynamically mounts when activeHoliday is set */}
      {activeHoliday && activeHoliday.particles && (
        <ParticleEffect type={activeHoliday.particles} />
      )}

      {/* LEFT PANE - Hero Image */}
      <div className="w-full md:w-[45%] relative border-b md:border-b-0 border-inherit z-10 hidden sm:block">
        <HeroImage 
          monthTheme={baseTheme} 
          activeHoliday={activeHoliday} 
        />
        {/* Navigation overlaid on image for desktop */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-6 z-20">
          <button onClick={prevMonth} className="p-2 rounded-full bg-black/30 text-white hover:bg-black/50 backdrop-blur-sm transition-all"><ChevronLeft size={24}/></button>
          <button onClick={nextMonth} className="p-2 rounded-full bg-black/30 text-white hover:bg-black/50 backdrop-blur-sm transition-all"><ChevronRight size={24}/></button>
        </div>
      </div>

      {/* RIGHT PANE - Interactive Grid & Notes */}
      <div className="w-full h-full md:w-[55%] relative flex flex-col z-10 preserve-3d overflow-y-auto">
        <AnimatePresence custom={direction} mode="popLayout">
          <motion.div
            key={format(currentDate, 'yyyy-MM')}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              type: "spring",
              stiffness: 90,
              damping: 18,
              mass: 1.1
            }}
            className="flex-1 flex flex-col p-6 sm:p-10 backface-hidden"
          >
            {/* Header (Mobile Nav included) */}
            <div className="flex items-center justify-between mb-8">
              <button onClick={prevMonth} className="md:hidden p-2"><ChevronLeft size={24}/></button>
              <h2 className="text-3xl font-bold uppercase tracking-widest" style={{ color: theme.primary }}>
                {format(currentDate, 'MMMM yyyy')}
              </h2>
              <button onClick={nextMonth} className="md:hidden p-2"><ChevronRight size={24}/></button>
            </div>

            {/* Calendar Grid */}
            <MonthGrid 
              currentDate={currentDate}
              theme={theme}
              startDate={startDate}
              endDate={endDate}
              hoverDate={hoverDate}
              setHoverDate={setHoverDate}
              handleDateSelection={handleDateSelection}
            />

            <hr className="my-6 border-current opacity-20" />

            {/* Notes Section */}
            <NotesPane 
              theme={theme}
              monthKey={format(currentDate, 'yyyy-MM')}
              placeholder={activeHoliday ? activeHoliday.notesPlaceholder : `Notes for ${format(currentDate, 'MMMM')}...`}
            />

          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}
