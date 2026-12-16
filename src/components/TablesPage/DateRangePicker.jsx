import { useState } from "react";
import "./DateRangePicker.css";

const DAY_MS = 24 * 60 * 60 * 1000;
const CALENDAR_DAYS = 42;
const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const SHORT_MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function toTime(dayKey) {
  const [year, month, day] = dayKey.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

function toDayKey(time) {
  return new Date(time).toISOString().slice(0, 10);
}

function getMonthStart(dayKey) {
  const date = new Date(toTime(dayKey));
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1);
}

function shiftMonth(monthStart, delta) {
  const date = new Date(monthStart);
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + delta, 1);
}

function buildCalendarDays(monthStart) {
  const month = new Date(monthStart).getUTCMonth();
  const mondayOffset = (new Date(monthStart).getUTCDay() + 6) % 7;
  const firstCell = monthStart - mondayOffset * DAY_MS;

  return Array.from({ length: CALENDAR_DAYS }, (_, index) => {
    const time = firstCell + index * DAY_MS;
    const date = new Date(time);
    return {
      key: toDayKey(time),
      day: date.getUTCDate(),
      inMonth: date.getUTCMonth() === month,
    };
  });
}

function formatShortDate(dayKey) {
  const date = new Date(toTime(dayKey));
  return `${SHORT_MONTH_NAMES[date.getUTCMonth()]} ${date.getUTCDate()}`;
}

function formatRangeLabel({ from, to }) {
  const fromDate = new Date(toTime(from));
  const toDate = new Date(toTime(to));
  const sameMonth =
    fromDate.getUTCFullYear() === toDate.getUTCFullYear() &&
    fromDate.getUTCMonth() === toDate.getUTCMonth();

  if (sameMonth) {
    return `${formatShortDate(from)} - ${toDate.getUTCDate()}, ${toDate.getUTCFullYear()}`;
  }
  return `${formatShortDate(from)}, ${fromDate.getUTCFullYear()} - ${formatShortDate(to)}, ${toDate.getUTCFullYear()}`;
}

function getDayClassName(day, range, pendingStart) {
  const isInRange = day.key >= range.from && day.key <= range.to;
  return [
    "date-range-picker__day",
    !day.inMonth && "date-range-picker__day--outside",
    isInRange && "date-range-picker__day--in-range",
    day.key === range.from && "date-range-picker__day--start",
    day.key === range.to && "date-range-picker__day--end",
    day.key === pendingStart && "date-range-picker__day--pending",
  ]
    .filter(Boolean)
    .join(" ");
}

export default function DateRangePicker({ range, bounds, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState(() => getMonthStart(range.from));
  const [pendingStart, setPendingStart] = useState(null);

  const isDisabled = (dayKey) =>
    bounds ? dayKey < bounds.min || dayKey > bounds.max : false;

  const handleToggle = () => {
    setIsOpen((open) => !open);
    setPendingStart(null);
    setViewMonth(getMonthStart(range.from));
  };

  const handleDayClick = (dayKey) => {
    if (isDisabled(dayKey)) return;

    if (pendingStart === null) {
      setPendingStart(dayKey);
      return;
    }

    onChange({
      from: dayKey < pendingStart ? dayKey : pendingStart,
      to: dayKey < pendingStart ? pendingStart : dayKey,
    });
    setPendingStart(null);
    setIsOpen(false);
  };

  const monthDate = new Date(viewMonth);
  const monthTitle = `${MONTH_NAMES[monthDate.getUTCMonth()]} ${monthDate.getUTCFullYear()}`;

  return (
    <div className="date-range-picker">
      <button
        type="button"
        className="date-range-picker__trigger"
        aria-expanded={isOpen}
        onClick={handleToggle}
      >
        {formatRangeLabel(range)}
        <span aria-hidden="true">▾</span>
      </button>

      {isOpen && (
        <div className="date-range-picker__panel" role="dialog" aria-label="Select date range">
          <div className="date-range-picker__header">
            <button
              type="button"
              className="date-range-picker__nav"
              aria-label="Previous month"
              onClick={() => setViewMonth(shiftMonth(viewMonth, -1))}
            >
              ‹
            </button>
            <span className="date-range-picker__title">{monthTitle}</span>
            <button
              type="button"
              className="date-range-picker__nav"
              aria-label="Next month"
              onClick={() => setViewMonth(shiftMonth(viewMonth, 1))}
            >
              ›
            </button>
          </div>

          <div className="date-range-picker__weekdays">
            {WEEKDAYS.map((weekday) => (
              <span key={weekday}>{weekday}</span>
            ))}
          </div>

          <div className="date-range-picker__grid">
            {buildCalendarDays(viewMonth).map((day) => (
              <button
                key={day.key}
                type="button"
                className={getDayClassName(day, range, pendingStart)}
                disabled={isDisabled(day.key)}
                onClick={() => handleDayClick(day.key)}
              >
                {day.day}
              </button>
            ))}
          </div>

          <p className="date-range-picker__hint">
            {pendingStart ? "Select end date" : "Select start date"}
          </p>
        </div>
      )}
    </div>
  );
}
