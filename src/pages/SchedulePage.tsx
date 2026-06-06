import { useState, useMemo } from 'react';
import { ChevronDown, Download, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { weeklySchedule, ScheduleItem } from '../data/schedule';
import { yogaClasses } from '../data/classes';
import { instructors } from '../data/instructors';
import Breadcrumbs from '../components/Breadcrumbs';
import LotusDivider from '../components/LotusDivider';
import BookingDrawer from '../components/BookingDrawer';

const classColorMap: { [key: string]: string } = {
  'hatha-yoga': 'bg-saffron-light',
  'vinyasa-flow': 'bg-sage-light',
  'ashtanga-yoga': 'bg-blue-50',
  'yin-yoga': 'bg-pink-50',
  'kundalini-yoga': 'bg-purple-50',
  'power-yoga': 'bg-amber-50',
  'prenatal-yoga': 'bg-rose-50',
  'restorative-yoga': 'bg-indigo-50',
  'yoga-nidra': 'bg-teal-50',
  'aerial-yoga': 'bg-orange-50',
  'kids-yoga': 'bg-green-50',
  'therapeutic-yoga': 'bg-red-50',
};

const getAvailabilityDot = (availability: string) => {
  switch (availability) {
    case 'open':
      return 'bg-green-500';
    case 'filling':
      return 'bg-amber-500';
    case 'full':
      return 'bg-red-500';
    default:
      return 'bg-gray-300';
  }
};

const getAvailabilityLabel = (availability: string) => {
  switch (availability) {
    case 'open':
      return 'Open';
    case 'filling':
      return 'Filling Up';
    case 'full':
      return 'Full';
    default:
      return 'Unknown';
  }
};

const getClassStyle = (slug: string) => {
  return classColorMap[slug] || 'bg-gray-100';
};

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function SchedulePage() {
  const [styleFilter, setStyleFilter] = useState<string>('');
  const [instructorFilter, setInstructorFilter] = useState<string>('');
  const [levelFilter, setLevelFilter] = useState<string>('');
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);
  const [selectedClassSlug, setSelectedClassSlug] = useState<string>();
  const [expandedDay, setExpandedDay] = useState<string | null>(null);

  const uniqueStyles = useMemo(() => {
    const styles = new Set<string>();
    weeklySchedule.forEach((item) => {
      const classInfo = yogaClasses.find((c) => c.slug === item.classSlug);
      if (classInfo) styles.add(classInfo.name);
    });
    return Array.from(styles).sort();
  }, []);

  const uniqueLevels = useMemo(() => {
    const levels = new Set<string>();
    yogaClasses.forEach((c) => levels.add(c.level));
    return Array.from(levels).sort();
  }, []);

  const filteredSchedule = useMemo(() => {
    return weeklySchedule.filter((item) => {
      const classInfo = yogaClasses.find((c) => c.slug === item.classSlug);

      if (!classInfo) return false;
      if (styleFilter && classInfo.name !== styleFilter) return false;
      if (instructorFilter && item.instructorSlug !== instructorFilter) return false;
      if (levelFilter && classInfo.level !== levelFilter) return false;
      if (onlineOnly && !item.isOnline) return false;

      return true;
    });
  }, [styleFilter, instructorFilter, levelFilter, onlineOnly]);

  const groupedByDay = useMemo(() => {
    const grouped: { [key: string]: ScheduleItem[] } = {};
    days.forEach((day) => {
      grouped[day] = filteredSchedule.filter((item) => item.day === day);
    });
    return grouped;
  }, [filteredSchedule]);

  const timeSlots = useMemo(() => {
    const times = new Set<string>();
    filteredSchedule.forEach((item) => times.add(item.time));
    return Array.from(times).sort((a, b) => {
      const timeA = new Date(`2024-01-01 ${a}`);
      const timeB = new Date(`2024-01-01 ${b}`);
      return timeA.getTime() - timeB.getTime();
    });
  }, [filteredSchedule]);

  const handleBookClass = (classSlug: string) => {
    setSelectedClassSlug(classSlug);
    setBookingDrawerOpen(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const openWhatsAppReminders = () => {
    const message = 'Hi Praana! I would like to subscribe to WhatsApp reminders for yoga classes.';
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/919876543210?text=${encoded}`, '_blank');
  };

  return (
    <>
      <Breadcrumbs items={[{ label: 'Classes' }]} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-text-dark leading-tight">
            Find your class
          </h1>
          <p className="font-body text-lg text-text-muted max-w-2xl mx-auto">
            Explore our comprehensive weekly schedule of yoga classes across all styles and levels.
            Click any class to book your spot.
          </p>
        </div>

        <LotusDivider />

        {/* Filters Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="font-display text-2xl font-bold text-text-dark">Filters</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Style Filter */}
            <div>
              <label className="block font-body text-sm font-medium text-text-dark mb-2">
                Yoga Style
              </label>
              <select
                value={styleFilter}
                onChange={(e) => setStyleFilter(e.target.value)}
                className="w-full px-4 py-2 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark"
              >
                <option value="">All Styles</option>
                {uniqueStyles.map((style) => (
                  <option key={style} value={style}>
                    {style}
                  </option>
                ))}
              </select>
            </div>

            {/* Instructor Filter */}
            <div>
              <label className="block font-body text-sm font-medium text-text-dark mb-2">
                Instructor
              </label>
              <select
                value={instructorFilter}
                onChange={(e) => setInstructorFilter(e.target.value)}
                className="w-full px-4 py-2 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark"
              >
                <option value="">All Instructors</option>
                {instructors.map((instructor) => (
                  <option key={instructor.slug} value={instructor.slug}>
                    {instructor.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Level Filter */}
            <div>
              <label className="block font-body text-sm font-medium text-text-dark mb-2">
                Level
              </label>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="w-full px-4 py-2 font-body border border-border-default rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron bg-cream-dark"
              >
                <option value="">All Levels</option>
                {uniqueLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>

            {/* Online Toggle */}
            <div className="flex items-end">
              <label className="flex items-center gap-3 font-body cursor-pointer p-2 rounded-lg hover:bg-cream-dark transition-colors">
                <input
                  type="checkbox"
                  checked={onlineOnly}
                  onChange={(e) => setOnlineOnly(e.target.checked)}
                  className="w-4 h-4 rounded border-border-default accent-saffron"
                />
                <span className="text-text-dark font-medium">Online Only</span>
              </label>
            </div>
          </div>
        </motion.div>

        {/* Desktop: Grid View */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="hidden md:block space-y-6 overflow-x-auto"
        >
          <div className="min-w-full">
            <div className="grid gap-1" style={{ gridTemplateColumns: `100px repeat(7, 1fr)` }}>
              {/* Header */}
              <div className="font-display font-bold text-sm text-text-dark px-2 py-3 border-b border-border-default"></div>
              {days.map((day) => (
                <div
                  key={day}
                  className="font-display font-bold text-sm text-text-dark px-2 py-3 text-center border-b border-border-default"
                >
                  {day}
                </div>
              ))}

              {/* Time Slots and Classes */}
              {timeSlots.map((time) => (
                <div key={`row-${time}`} className="contents">
                  <div className="font-body text-xs font-semibold text-text-muted px-2 py-2 border-b border-border-default">
                    {time}
                  </div>
                  {days.map((day) => {
                    const classItem = groupedByDay[day].find((item) => item.time === time);
                    return (
                      <div
                        key={`${day}-${time}`}
                        className="px-1 py-1 border-b border-border-default min-h-[120px]"
                      >
                        {classItem ? (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            onClick={() => handleBookClass(classItem.classSlug)}
                            className={`w-full h-full p-2 rounded-lg ${getClassStyle(classItem.classSlug)} border-2 border-transparent hover:border-saffron transition-all cursor-pointer text-left flex flexlex-col justify-between`}
                          >
                            <div>
                              <p className="font-body font-bold text-xs md:text-sm text-text-dark leading-tight">
                                {classItem.className}
                              </p>
                              <p className="font-body text-xs text-text-muted mt-1">
                                {classItem.instructor.split(' ')[0]}
                              </p>
                            </div>
                            <div className="flex items-center justify-between gap-2 mt-2">
                              <span className="font-body text-xs text-text-muted">
                                {classItem.duration}min
                              </span>
                              <div
                                className={`w-2 h-2 rounded-full ${getAvailabilityDot(classItem.availability)}`}
                                title={getAvailabilityLabel(classItem.availability)}
                              ></div>
                            </div>
                          </motion.button>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Mobile: Accordion View */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="md:hidden space-y-2"
        >
          {days.map((day) => {
            const dayClasses = groupedByDay[day];
            return (
              <div
                key={day}
                className="border border-border-default rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedDay(expandedDay === day ? null : day)}
                  className="w-full flex items-center justify-between p-4 bg-cream-dark hover:bg-cream transition-colors"
                >
                  <h3 className="font-display font-bold text-text-dark">{day}</h3>
                  <ChevronDown
                    size={20}
                    className={`text-saffron transition-transform ${
                      expandedDay === day ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expandedDay === day && (
                  <div className="divide-y divide-border-default">
                    {dayClasses.length > 0 ? (
                      dayClasses.map((item, idx) => (
                        <motion.button
                          key={idx}
                          onClick={() => handleBookClass(item.classSlug)}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className={`w-full p-4 text-left ${getClassStyle(item.classSlug)} hover:shadow-lg transition-all`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <p className="font-display font-bold text-text-dark">
                                {item.time}
                              </p>
                              <p className="font-body font-semibold text-text-dark mt-1">
                                {item.className}
                              </p>
                              <p className="font-body text-sm text-text-muted mt-1">
                                with {item.instructor}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <span className="font-body text-xs text-text-muted">
                                  {item.duration} min
                                </span>
                                <span className="font-body text-xs px-2 py-1 bg-cream rounded">
                                  {getAvailabilityLabel(item.availability)}
                                </span>
                              </div>
                            </div>
                            <div
                              className={`w-3 h-3 rounded-full flex-shrink-0 mt-1 ${getAvailabilityDot(item.availability)}`}
                            ></div>
                          </div>
                        </motion.button>
                      ))
                    ) : (
                      <div className="p-4 text-center">
                        <p className="font-body text-text-muted">No classes match your filters</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </motion.div>

        <LotusDivider />

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <h3 className="font-display text-xl font-bold text-text-dark">Legend</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Availability */}
            <div>
              <h4 className="font-body font-semibold text-text-dark mb-3">Availability</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="font-body text-sm text-text-dark">Open - Plenty of spots</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <span className="font-body text-sm text-text-dark">Filling Up - Few spots</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="font-body text-sm text-text-dark">Full - Class is booked</span>
                </div>
              </div>
            </div>

            {/* Class Styles Sample */}
            <div>
              <h4 className="font-body font-semibold text-text-dark mb-3">Class Styles</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded bg-saffron-light border border-saffron"></div>
                  <span className="font-body text-sm text-text-dark">Hatha</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded bg-sage-light border border-sage"></div>
                  <span className="font-body text-sm text-text-dark">Vinyasa</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded bg-blue-50 border border-blue-200"></div>
                  <span className="font-body text-sm text-text-dark">Ashtanga</span>
                </div>
              </div>
            </div>

            {/* Info */}
            <div>
              <h4 className="font-body font-semibold text-text-dark mb-3">Class Types</h4>
              <div className="space-y-2 font-body text-sm text-text-muted">
                <p>Click any class to book a spot</p>
                <p>Classes can be in-studio or online</p>
                <p>All levels welcome with modifications</p>
              </div>
            </div>
          </div>
        </motion.div>

        <LotusDivider />

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto"
        >
          <button
            onClick={handlePrint}
            className="btn-primary flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-body font-bold transition-all flex-1"
          >
            <Download size={20} />
            Download Schedule
          </button>

          <button
            onClick={openWhatsAppReminders}
            className="btn-secondary flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-body font-bold transition-all flex-1"
          >
            <MessageCircle size={20} />
            WhatsApp Reminders
          </button>
        </motion.div>
      </motion.div>

      {/* Booking Drawer */}
      <BookingDrawer
        isOpen={bookingDrawerOpen}
        onClose={() => setBookingDrawerOpen(false)}
        classSlug={selectedClassSlug}
      />
    </>
  );
}
