import React, { useState } from 'react';
import { Plus, Trash2, Calendar, TrendingUp, Award, Moon, Sun } from 'lucide-react';

const HabitTracker = () => {
  const [habits, setHabits] = useState([
    { id: 1, name: 'Morning Workout', category: 'January', color: 'teal' },
    { id: 2, name: 'Protein Shake', category: 'January', color: 'teal' },
    { id: 3, name: 'Drink 8 glasses water', category: 'January', color: 'teal' },
    { id: 4, name: 'Skincare', category: 'January', color: 'teal' },
    { id: 5, name: 'Audio Book 30mins', category: 'February', color: 'orange' },
    { id: 6, name: 'Take Vitamins', category: 'February', color: 'orange' },
    { id: 7, name: 'Meditate', category: 'March', color: 'purple' },
  ]);
  
  const [newHabitName, setNewHabitName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('January');
  const [trackedDays, setTrackedDays] = useState({});
  const [activeMonth, setActiveMonth] = useState('January');
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const months = [
    { name: 'January', days: 31, color: 'teal' },
    { name: 'February', days: 28, color: 'orange' },
    { name: 'March', days: 31, color: 'purple' },
    { name: 'April', days: 30, color: 'blue' },
    { name: 'May', days: 31, color: 'green' },
    { name: 'June', days: 30, color: 'pink' },
    { name: 'July', days: 31, color: 'red' },
    { name: 'August', days: 31, color: 'yellow' },
    { name: 'September', days: 30, color: 'indigo' },
    { name: 'October', days: 31, color: 'violet' },
    { name: 'November', days: 30, color: 'cyan' },
    { name: 'December', days: 31, color: 'emerald' }
  ];

  const monthColorMap = {
    teal: 'from-teal-500 to-teal-600',
    orange: 'from-orange-500 to-orange-600',
    purple: 'from-purple-500 to-purple-600',
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    pink: 'from-pink-500 to-pink-600',
    red: 'from-red-500 to-red-600',
    yellow: 'from-yellow-500 to-yellow-600',
    indigo: 'from-indigo-500 to-indigo-600',
    violet: 'from-violet-500 to-violet-600',
    cyan: 'from-cyan-500 to-cyan-600',
    emerald: 'from-emerald-500 to-emerald-600'
  };

  const monthBgMap = {
    teal: 'bg-teal-600',
    orange: 'bg-orange-600',
    purple: 'bg-purple-600',
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    pink: 'bg-pink-600',
    red: 'bg-red-600',
    yellow: 'bg-yellow-600',
    indigo: 'bg-indigo-600',
    violet: 'bg-violet-600',
    cyan: 'bg-cyan-600',
    emerald: 'bg-emerald-600'
  };

  const activeMonthData = months.find(m => m.name === activeMonth);
  const days = Array.from({ length: activeMonthData.days }, (_, i) => i + 1);

  const getFirstDayOfWeek = (monthName) => {
    const monthIndex = months.findIndex(m => m.name === monthName);
    const date = new Date(2026, monthIndex, 1);
    return date.getDay();
  };

  const generateWeekLabels = () => {
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const firstDay = getFirstDayOfWeek(activeMonth);
    const labels = [];
    
    for (let i = 0; i < days.length; i++) {
      const dayOfWeek = (firstDay + i) % 7;
      labels.push(weekDays[dayOfWeek]);
    }
    
    return labels;
  };

  const weekLabels = generateWeekLabels();

  const toggleDay = (habitId, day) => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.toLocaleString('default', { month: 'long' });
    const currentDay = today.getDate();
    
    const monthIndex = months.findIndex(m => m.name === activeMonth);
    const selectedDate = new Date(2026, monthIndex, day);
    const todayDate = new Date(currentYear, today.getMonth(), currentDay);
    
    if (selectedDate.getTime() === todayDate.getTime()) {
      setTrackedDays(prev => ({
        ...prev,
        [`${habitId}-${activeMonth}-${day}`]: !prev[`${habitId}-${activeMonth}-${day}`]
      }));
    }
  };

  const addHabit = () => {
    if (newHabitName.trim()) {
      const monthData = months.find(m => m.name === selectedCategory);
      setHabits([...habits, {
        id: Date.now(),
        name: newHabitName,
        category: selectedCategory,
        color: monthData.color
      }]);
      setNewHabitName('');
    }
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter(h => h.id !== id));
  };

  const getCompletionRate = (habitId, monthName) => {
    const monthData = months.find(m => m.name === monthName);
    const monthDays = Array.from({ length: monthData.days }, (_, i) => i + 1);
    const completed = monthDays.filter(day => 
      trackedDays[`${habitId}-${monthName}-${day}`]
    ).length;
    return Math.round((completed / monthData.days) * 100);
  };

  const getCompletedCount = (habitId, monthName) => {
    const monthData = months.find(m => m.name === monthName);
    const monthDays = Array.from({ length: monthData.days }, (_, i) => i + 1);
    return monthDays.filter(day => trackedDays[`${habitId}-${monthName}-${day}`]).length;
  };

  const groupedHabits = habits.reduce((acc, habit) => {
    if (!acc[habit.category]) acc[habit.category] = [];
    acc[habit.category].push(habit);
    return acc;
  }, {});

  const getTotalStats = () => {
    let total = 0;
    let completed = 0;
    
    habits.forEach(habit => {
      const monthData = months.find(m => m.name === habit.category);
      total += monthData.days;
      completed += getCompletedCount(habit.id, habit.category);
    });
    
    return { total, completed, percentage: total > 0 ? Math.round((completed / total) * 100) : 0 };
  };

  const stats = getTotalStats();

  // Generate year overview data for GitHub-style contribution grid
  const generateYearOverview = () => {
    const yearData = [];
    
    months.forEach((month, monthIndex) => {
      for (let day = 1; day <= month.days; day++) {
        const date = new Date(2026, monthIndex, day);
        const monthHabits = habits.filter(h => h.category === month.name);
        const completedCount = monthHabits.filter(habit => 
          trackedDays[`${habit.id}-${month.name}-${day}`]
        ).length;
        const totalHabits = monthHabits.length;
        
        yearData.push({
          date,
          month: month.name,
          day,
          completed: completedCount,
          total: totalHabits,
          percentage: totalHabits > 0 ? (completedCount / totalHabits) * 100 : 0
        });
      }
    });
    
    return yearData;
  };

  const yearOverview = generateYearOverview();

  const getContributionGrid = () => {
    const grid = [];
    const startDate = new Date(2026, 0, 1);
    const startDay = startDate.getDay();
    
    for (let i = 0; i < startDay; i++) {
      grid.push(null);
    }
    
    yearOverview.forEach(day => {
      grid.push(day);
    });
    
    const weeks = [];
    for (let i = 0; i < grid.length; i += 7) {
      weeks.push(grid.slice(i, i + 7));
    }
    
    return weeks;
  };

  const contributionWeeks = getContributionGrid();

  const getContributionColor = (percentage) => {
    if (isDarkMode) {
      if (percentage === 0) return 'bg-gray-800';
      if (percentage < 25) return 'bg-emerald-900/50';
      if (percentage < 50) return 'bg-emerald-700/70';
      if (percentage < 75) return 'bg-emerald-500';
      return 'bg-emerald-400';
    } else {
      if (percentage === 0) return 'bg-gray-200';
      if (percentage < 25) return 'bg-emerald-200';
      if (percentage < 50) return 'bg-emerald-400';
      if (percentage < 75) return 'bg-emerald-600';
      return 'bg-emerald-700';
    }
  };

  // Theme classes
  const bgClass = isDarkMode ? 'bg-gray-950' : 'bg-gradient-to-br from-gray-50 via-teal-50 to-orange-50';
  const cardBg = isDarkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white';
  const textPrimary = isDarkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = isDarkMode ? 'text-gray-400' : 'text-gray-600';
  const textTertiary = isDarkMode ? 'text-gray-500' : 'text-gray-500';
  const hoverBg = isDarkMode ? 'hover:bg-gray-800/50' : 'hover:bg-gray-50';
  const inputBg = isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100 placeholder-gray-500' : 'bg-white border-gray-200';
  const divider = isDarkMode ? 'divide-gray-800' : 'divide-gray-100';
  const checkboxEmpty = isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-100';
  const checkboxEmptyHover = isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200';

  return (
    <div className={`min-h-screen ${bgClass} p-6`}>
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-orange-500 bg-clip-text text-transparent mb-2">
                Habit Tracker 2026
              </h1>
              <p className={textSecondary}>Build better habits, one day at a time</p>
            </div>
            
            {/* Stats Cards and Theme Toggle */}
            <div className="flex gap-4 items-center">
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`${cardBg} rounded-xl shadow-md p-3 ${textPrimary} hover:scale-105 transition`}
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
              </button>
              
              <div className={`${cardBg} rounded-xl shadow-md p-4 min-w-[140px]`}>
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="text-teal-600" size={20} />
                  <span className={`text-xs ${textSecondary} font-medium`}>Total Progress</span>
                </div>
                <div className={`text-2xl font-bold ${textPrimary}`}>{stats.percentage}%</div>
              </div>
              
              <div className={`${cardBg} rounded-xl shadow-md p-4 min-w-[140px]`}>
                <div className="flex items-center gap-2 mb-1">
                  <Award className="text-orange-500" size={20} />
                  <span className={`text-xs ${textSecondary} font-medium`}>Completed</span>
                </div>
                <div className={`text-2xl font-bold ${textPrimary}`}>{stats.completed}/{stats.total}</div>
              </div>
            </div>
          </div>

          {/* Month Tabs */}
          <div className="flex gap-2 mb-4 flex-wrap">
            {months.map((month) => (
              <button
                key={month.name}
                onClick={() => setActiveMonth(month.name)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeMonth === month.name
                    ? `${monthBgMap[month.color]} text-white shadow-lg`
                    : `${cardBg} ${textSecondary} hover:bg-opacity-80`
                }`}
              >
                <Calendar size={14} className="inline mr-2" />
                {month.name}
              </button>
            ))}
          </div>

          {/* Add Habit Bar */}
          <div className={`${cardBg} rounded-xl shadow-md p-4`}>
            <div className="flex gap-3">
              <input
                type="text"
                value={newHabitName}
                onChange={(e) => setNewHabitName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addHabit()}
                placeholder="Enter a new habit..."
                className={`flex-1 px-4 py-3 border-2 ${inputBg} rounded-lg focus:outline-none focus:border-teal-500 transition`}
              />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className={`px-4 py-3 border-2 ${inputBg} rounded-lg focus:outline-none focus:border-teal-500 transition`}
              >
                {months.map(month => (
                  <option key={month.name} value={month.name}>{month.name}</option>
                ))}
              </select>
              <button
                onClick={addHabit}
                className="px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-lg hover:from-teal-700 hover:to-teal-800 transition shadow-md flex items-center gap-2 font-medium"
              >
                <Plus size={20} />
                Add Habit
              </button>
            </div>
          </div>
        </div>

        {/* Tracker Grid */}
        <div className={`${cardBg} rounded-xl shadow-xl overflow-hidden mb-6`}>
          {Object.entries(groupedHabits)
            .filter(([category]) => category === activeMonth)
            .map(([category, categoryHabits]) => {
              const monthData = months.find(m => m.name === category);
              
              return (
                <div key={category}>
                  {/* Category Header */}
                  <div className={`bg-gradient-to-r ${monthColorMap[monthData.color]} px-6 py-4`}>
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-bold text-white">{category} 2026</h2>
                      <div className="flex gap-4 text-white text-sm font-medium">
                        <span className="w-16 text-center">Done</span>
                        <span className="w-16 text-center">Goal</span>
                        <span className="w-32 text-center">Progress</span>
                      </div>
                    </div>
                  </div>

                  {/* Habits */}
                  <div className={`divide-y ${divider}`}>
                    {categoryHabits.map((habit) => (
                      <div key={habit.id} className={`px-6 py-4 ${hoverBg} transition group`}>
                        <div className="flex items-center gap-6">
                          {/* Habit Name */}
                          <div className="w-48 flex-shrink-0 flex items-center gap-3">
                            <span className={`font-medium ${textPrimary}`}>{habit.name}</span>
                            <button
                              onClick={() => deleteHabit(habit.id)}
                              className={`opacity-0 group-hover:opacity-100 transition ${isDarkMode ? 'text-red-400 hover:text-red-300' : 'text-red-500 hover:text-red-700'}`}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>

                          {/* Scrollable Day Checkboxes */}
                          <div className="flex-1 overflow-x-auto">
                            <div className="inline-block min-w-full">
                              {/* Week Labels */}
                              <div className="flex gap-1 mb-1">
                                {weekLabels.map((weekDay, idx) => (
                                  <div key={idx} className={`w-7 text-center text-[10px] ${textTertiary} font-medium`}>
                                    {weekDay}
                                  </div>
                                ))}
                              </div>
                              
                              {/* Day Numbers */}
                              <div className="flex gap-1 mb-1">
                                {days.map(day => (
                                  <div key={day} className={`w-7 text-center text-[15px] ${textSecondary}`}>
                                    {day}
                                  </div>
                                ))}
                              </div>
                              
                              <div className="flex gap-1">
                                {days.map(day => {
                                  const isChecked = trackedDays[`${habit.id}-${category}-${day}`];
                                  
                                  const today = new Date();
                                  const currentYear = today.getFullYear();
                                  const currentDay = today.getDate();
                                  const currentMonth = today.toLocaleString('default', { month: 'long' });
                                  const isToday = currentMonth === category && currentDay === day;
                                  const isPast = new Date(2026, months.findIndex(m => m.name === category), day) < new Date(currentYear, today.getMonth(), currentDay);
                                  const isFuture = new Date(2026, months.findIndex(m => m.name === category), day) > new Date(currentYear, today.getMonth(), currentDay);
                                  
                                  return (
                                    <button
                                      key={day}
                                      onClick={() => toggleDay(habit.id, day)}
                                      disabled={!isToday}
                                      className={`w-7 h-7 rounded-sm transition-all duration-200 ${
                                        isToday 
                                          ? 'hover:ring-1 hover:ring-offset-1 cursor-pointer' 
                                          : 'cursor-not-allowed opacity-50'
                                      } ${
                                        isChecked
                                          ? `${monthBgMap[habit.color]} ${isToday ? `hover:ring-${habit.color}-400` : ''}`
                                          : `${checkboxEmpty} ${isToday ? `${checkboxEmptyHover} hover:ring-gray-300` : ''}`
                                      } ${isToday ? `ring-1 ring-yellow-200 ${isDarkMode ? 'ring-offset-gray-900' : 'ring-offset-white'} ring-offset-1` : ''}`}
                                      title={
                                        isToday 
                                          ? `Today: ${category} ${day} - Click to toggle` 
                                          : isFuture 
                                            ? `Future date: ${category} ${day} - Cannot mark`
                                            : `Past date: ${category} ${day} - Cannot change`
                                      }
                                    >
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>

                          {/* Stats */}
                          <div className="flex gap-4 items-center flex-shrink-0">
                            <div className="w-16 text-center">
                              <span className={`text-lg font-bold ${textPrimary}`}>{getCompletedCount(habit.id, category)}</span>
                            </div>
                            <div className="w-16 text-center">
                              <span className={textSecondary}>{monthData.days}</span>
                            </div>
                            <div className="w-32">
                              <div className="flex items-center gap-2">
                                <div className={`flex-1 h-3 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'} rounded-full overflow-hidden`}>
                                  <div 
                                    className={`h-full bg-gradient-to-r ${monthColorMap[habit.color]} transition-all duration-500`}
                                    style={{ width: `${getCompletionRate(habit.id, category)}%` }}
                                  ></div>
                                </div>
                                <span className={`text-sm font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} w-10`}>
                                  {getCompletionRate(habit.id, category)}%
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
        </div>

        {/* GitHub-Style Contribution Grid */}
        <div className={`${cardBg} rounded-xl shadow-2xl p-6 w-full`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`text-xl font-bold ${textPrimary}`}>2026 Habit Contributions</h2>
            <div className={`flex items-center gap-2 text-sm ${textSecondary}`}>
              <span>Less</span>
              <div className="flex gap-1">
                {isDarkMode ? (
                  <>
                    <div className="w-3 h-3 rounded-sm bg-gray-800"></div>
                    <div className="w-3 h-3 rounded-sm bg-emerald-900/50"></div>
                    <div className="w-3 h-3 rounded-sm bg-emerald-700/70"></div>
                    <div className="w-3 h-3 rounded-sm bg-emerald-500"></div>
                    <div className="w-3 h-3 rounded-sm bg-emerald-400"></div>
                  </>
                ) : (
                  <>
                    <div className="w-3 h-3 rounded-sm bg-gray-200"></div>
                    <div className="w-3 h-3 rounded-sm bg-emerald-200"></div>
                    <div className="w-3 h-3 rounded-sm bg-emerald-400"></div>
                    <div className="w-3 h-3 rounded-sm bg-emerald-600"></div>
                    <div className="w-3 h-3 rounded-sm bg-emerald-700"></div>
                  </>
                )}
              </div>
              <span>More</span>
            </div>
          </div>
          
          <div className="w-full overflow-x-auto">
            <div className="inline-block min-w-full">
              {/* Month indicators */}
              <div className="flex gap-1 mb-2 pl-12">
                {(() => {
                  const monthIndicators = [];
                  let currentMonth = '';
                  let weekCount = 0;
                  
                  contributionWeeks.forEach((week, idx) => {
                    const firstDayInWeek = week.find(day => day !== null);
                    if (firstDayInWeek && firstDayInWeek.month !== currentMonth) {
                      if (currentMonth !== '') {
                        monthIndicators.push(
                          <div key={currentMonth} style={{ width: `${weekCount * 16}px` }} className={`text-xs ${textSecondary} font-medium`}>
                            {currentMonth.slice(0, 3)}
                          </div>
                        );
                      }
                      currentMonth = firstDayInWeek.month;
                      weekCount = 1;
                    } else {
                      weekCount++;
                    }
                  });
                  
                  if (currentMonth !== '') {
                    monthIndicators.push(
                      <div key={currentMonth} style={{ width: `${weekCount * 16}px` }} className={`text-xs ${textSecondary} font-medium`}>
                        {currentMonth.slice(0, 3)}
                      </div>
                    );
                  }
                  
                  return monthIndicators;
                })()}
              </div>
              
              <div className="flex gap-1">
                {/* Day labels */}
                <div className="flex flex-col justify-start pt-0">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, idx) => (
                    <div key={idx} className={`h-3 flex items-center text-xs ${textTertiary} mb-1 w-10`}>
                      {idx % 2 === 1 ? day : ''}
                    </div>
                  ))}
                </div>
                
                {/* Contribution squares */}
                <div className="flex gap-1 flex-1">
                  {contributionWeeks.map((week, weekIdx) => (
                    <div key={weekIdx} className="flex flex-col gap-1">
                      {week.map((day, dayIdx) => {
                        if (!day) {
                          return <div key={dayIdx} className="w-3 h-3"></div>;
                        }
                        
                        const colorClass = getContributionColor(day.percentage);
                        const tooltipText = `${day.month} ${day.day}: ${day.completed}/${day.total} habits`;
                        
                        return (
                          <div
                            key={dayIdx}
                            className={`w-3 h-3 rounded-sm ${colorClass} ${isDarkMode ? 'border border-gray-900/50' : 'border border-gray-300/50'} hover:ring-1 hover:ring-gray-500 transition-all cursor-pointer`}
                            title={tooltipText}
                          ></div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className={`mt-4 text-sm ${textTertiary}`}>
            {stats.completed} habits completed this year
          </div>
        </div>

        {/* Footer */}
        <div className={`mt-6 text-center text-sm ${textTertiary}`}>
          <p>💪 Keep going! Every checkbox is a step towards your goals.</p>
        </div>
      </div>
    </div>
  );
};

export default HabitTracker;