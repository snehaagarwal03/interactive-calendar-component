import React from 'react';
import { 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  format, 
  isSameMonth, 
  isSameDay,
  isWithinInterval,
  isBefore,
  isAfter
} from 'date-fns';
import { festivals } from '../lib/themeData';

export default function MonthGrid({ 
  currentDate, 
  theme, 
  startDate, 
  endDate, 
  hoverDate, 
  setHoverDate, 
  handleDateSelection 
}) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  
  // Create a grid starting from Sunday to Saturday covering all weeks of the month
  const startDateGrid = startOfWeek(monthStart);
  const endDateGrid = endOfWeek(monthEnd);
  
  const days = eachDayOfInterval({
    start: startDateGrid,
    end: endDateGrid
  });

  const weekDays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  // Check if a day is within the currently selected range visually
  const isSelectedRange = (day) => {
    if (startDate && endDate) {
      if (isBefore(startDate, endDate)) {
        return isWithinInterval(day, { start: startDate, end: endDate });
      }
      return isWithinInterval(day, { start: endDate, end: startDate });
    }
    
    // Ghost range on hover
    if (startDate && !endDate && hoverDate) {
      if (isBefore(startDate, hoverDate)) {
         return isWithinInterval(day, { start: startDate, end: hoverDate }) && !isSameDay(day, startDate);
      } else {
         return isWithinInterval(day, { start: hoverDate, end: startDate }) && !isSameDay(day, startDate);
      }
    }
    return false;
  };

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* Days of week header */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center mb-4 text-xs font-bold font-mono tracking-wider" style={{ color: theme.primary }}>
        {weekDays.map((day, idx) => (
          <div key={day} className={idx === 0 || idx === 6 ? "opacity-70" : ""}>
            {day}
          </div>
        ))}
      </div>
      
      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 flex-1 auto-rows-fr">
        {days.map(day => {
          const dateString = format(day, 'yyyy-MM-dd');
          const isFestival = festivals[dateString];
          
          const isCurrentMonth = isSameMonth(day, monthStart);
          const isStart = startDate && isSameDay(day, startDate);
          const isEnd = endDate && isSameDay(day, endDate);
          const inRange = isSelectedRange(day);
          
          // Compute visual states
          let bgClass = "bg-transparent";
          let textClass = "";
          let roundClass = "rounded-lg"; // default rounding

          if (!isCurrentMonth) {
            textClass = "text-gray-300 opacity-50";
          } else {
             // Handle Range styling
             if (isStart || isEnd) {
               // Hard highlight
               bgClass = ""; 
               textClass = "font-bold shadow-md transform scale-105 z-10";
             } else if (inRange) {
               // Soft highlight for between days
               bgClass = "opacity-20";
               roundClass = "rounded-none"; // connect the bars mentally
             } else {
               textClass = "hover:bg-gray-100/50 transition-colors";
             }
             
             if (isFestival && !isStart && !isEnd && !inRange) {
               // Subtly highlight festival dates if not selected
               bgClass = "bg-gray-100/30 ring-1 ring-inset ring-current opacity-70";
             }
          }

          return (
            <button
              key={dateString}
              onClick={() => isCurrentMonth && handleDateSelection(dateString, !!isFestival)}
              onMouseEnter={() => isCurrentMonth && setHoverDate(day)}
              onMouseLeave={() => isCurrentMonth && setHoverDate(null)}
              disabled={!isCurrentMonth}
              className={`relative flex flex-col items-center justify-center p-2 sm:p-3 transition-all duration-200 cursor-pointer ${bgClass} ${textClass} ${roundClass}`}
              style={{
                // Inject manual styles so we use the dynamic theme palette smoothly
                backgroundColor: (isStart || isEnd) ? theme.accent : ((inRange) ? theme.accent : undefined),
                color: (isStart || isEnd) ? '#ffffff' : undefined,
              }}
              title={isFestival ? isFestival.name : ""}
            >
              <span className="z-10 relative flex flex-col items-center">
                <span>{format(day, 'd')}</span>
                {isFestival && (
                  <span className="mt-1 text-[12px] md:text-sm drop-shadow-md pb-0 leading-none">
                    {isFestival.icon}
                  </span>
                )}
              </span>
              
              {/* If it's a festival, put a subtle glow ring under the number */}
              {isFestival && isCurrentMonth && (
                 <div className="absolute inset-2 rounded-full ring-2 ring-current opacity-20 pointer-events-none" style={{ color: theme.accent }} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
