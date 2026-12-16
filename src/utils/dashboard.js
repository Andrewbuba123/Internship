import { getCurrentPhase, TOTAL_PHASES } from "./studies";

const AWAITING_STATUSES = [
  "RECRUITING",
  "NOT_YET_RECRUITING",
  "ENROLLING_BY_INVITATION",
  "ACTIVE_NOT_RECRUITING",
];
const ON_HOLD_STATUSES = ["SUSPENDED"];
const STOPPED_STATUSES = ["TERMINATED", "WITHDRAWN"];
const COMPLETED_STATUS = "COMPLETED";
const YEARS_SHOWN = 8;
const DEFAULT_RANGE_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;
const FULL_DATE_LENGTH = 10;
const MONTH_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const getStatus = (study) => study.protocolSection?.statusModule?.overallStatus;
const getStartDate = (study) =>
  study.protocolSection?.statusModule?.startDateStruct?.date;
const getCompletionDate = (study) =>
  study.protocolSection?.statusModule?.completionDateStruct?.date;
const getPhases = (study) => study.protocolSection?.designModule?.phases ?? [];
const getEnrollment = (study) =>
  study.protocolSection?.designModule?.enrollmentInfo?.count ?? null;

function getYear(dateString) {
  return dateString ? Number(dateString.slice(0, 4)) : null;
}

function isFullDate(dateString) {
  return typeof dateString === "string" && dateString.length === FULL_DATE_LENGTH;
}

function parseDay(dayKey) {
  const [year, month, day] = dayKey.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

function toDayKey(timestamp) {
  return new Date(timestamp).toISOString().slice(0, FULL_DATE_LENGTH);
}

function formatDayLabel(timestamp) {
  const date = new Date(timestamp);
  return `${String(date.getUTCDate()).padStart(2, "0")} ${MONTH_LABELS[date.getUTCMonth()]}`;
}

const hasStatus = (statuses) => (study) => statuses.includes(getStatus(study));
const isCompleted = hasStatus([COMPLETED_STATUS]);
const isStarted = (year) => (study) => getYear(getStartDate(study)) === year;
const isCompletedIn = (year) => (study) =>
  isCompleted(study) && getYear(getCompletionDate(study)) === year;

function percentOf(part, total) {
  return total === 0 ? 0 : Math.round((part / total) * 100);
}

function countWhere(studies, predicate) {
  return studies.filter(predicate).length;
}

function countByDay(dateValues) {
  const counts = new Map();
  dateValues.filter(isFullDate).forEach((dayKey) => {
    counts.set(dayKey, (counts.get(dayKey) ?? 0) + 1);
  });
  return counts;
}

const currentYear = () => new Date().getFullYear();

function getPastStartYears(studies) {
  return studies
    .map((study) => getYear(getStartDate(study)))
    .filter((year) => year && year <= currentYear());
}

function getRecentYears(studies) {
  const years = getPastStartYears(studies);
  const lastYear = years.length > 0 ? Math.max(...years) : currentYear();
  return Array.from(
    { length: YEARS_SHOWN },
    (_, index) => lastYear - YEARS_SHOWN + 1 + index,
  );
}

export function getDateBounds(studies) {
  const dayKeys = studies
    .flatMap((study) => [getStartDate(study), getCompletionDate(study)])
    .filter(isFullDate)
    .sort();
  if (dayKeys.length === 0) {
    return null;
  }
  return { min: dayKeys[0], max: dayKeys[dayKeys.length - 1] };
}

export function getDefaultRange(studies) {
  const today = toDayKey(Date.now());
  const pastStarts = studies
    .map(getStartDate)
    .filter((dayKey) => isFullDate(dayKey) && dayKey <= today)
    .sort();
  const to = pastStarts.length > 0 ? pastStarts[pastStarts.length - 1] : today;
  const from = toDayKey(parseDay(to) - DEFAULT_RANGE_DAYS * DAY_MS);
  return { from, to };
}

function buildSummary(studies) {
  return [
    {
      id: "awaiting",
      label: "Awaiting results",
      count: countWhere(studies, hasStatus(AWAITING_STATUSES)),
    },
    {
      id: "on-hold",
      label: "On hold",
      count: countWhere(studies, hasStatus(ON_HOLD_STATUSES)),
    },
    {
      id: "stopped",
      label: "Terminated",
      count: countWhere(studies, hasStatus(STOPPED_STATUSES)),
    },
  ];
}

function buildDaily(studies, range) {
  const fromTime = parseDay(range.from);
  const toTime = parseDay(range.to);
  if (Number.isNaN(fromTime) || Number.isNaN(toTime) || fromTime > toTime) {
    return [];
  }

  const startCounts = countByDay(studies.map(getStartDate));
  const completionCounts = countByDay(
    studies.filter(isCompleted).map(getCompletionDate),
  );
  const days = [];
  for (let time = fromTime; time <= toTime; time += DAY_MS) {
    const dayKey = toDayKey(time);
    days.push({
      key: dayKey,
      label: formatDayLabel(time),
      started: startCounts.get(dayKey) ?? 0,
      completed: completionCounts.get(dayKey) ?? 0,
    });
  }
  return days;
}

function buildYearly(studies) {
  return getRecentYears(studies).map((year) => ({
    label: String(year),
    started: countWhere(studies, isStarted(year)),
    completed: countWhere(studies, isCompletedIn(year)),
  }));
}

function buildTestingProcess(studies) {
  const withPhase = studies.filter((study) => getCurrentPhase(getPhases(study)) > 0);
  const segments = Array.from({ length: TOTAL_PHASES }, (_, index) => ({
    label: `Phase ${index + 1}`,
    count: countWhere(
      withPhase,
      (study) => getCurrentPhase(getPhases(study)) === index + 1,
    ),
  }));

  return {
    percent: percentOf(withPhase.length, studies.length),
    segments: segments.map((segment) => ({
      ...segment,
      percent: percentOf(segment.count, withPhase.length),
    })),
  };
}

function buildParticipants(studies) {
  const withEnrollment = studies.filter((study) => getEnrollment(study) !== null);
  return {
    total: withEnrollment.reduce((sum, study) => sum + getEnrollment(study), 0),
    percent: percentOf(withEnrollment.length, studies.length),
  };
}

export function buildDashboard(studies, range) {
  const total = studies.length;
  const completed = countWhere(studies, isCompleted);
  const awaiting = countWhere(studies, hasStatus(AWAITING_STATUSES));

  return {
    summary: buildSummary(studies),
    daily: buildDaily(studies, range),
    yearly: buildYearly(studies),
    testedDrugs: {
      total,
      legend: [
        { label: "Completed", percent: percentOf(completed, total) },
        { label: "Awaiting results", percent: percentOf(awaiting, total) },
      ],
    },
    completedTotal: completed,
    testingProcess: buildTestingProcess(studies),
    participants: buildParticipants(studies),
  };
}
