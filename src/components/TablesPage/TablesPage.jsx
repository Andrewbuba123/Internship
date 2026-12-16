import { useMemo, useState } from "react";
import { useGetStudiesQuery } from "../../store/clinicalTrialsApi";
import {
  buildDashboard,
  getDateBounds,
  getDefaultRange,
} from "../../utils/dashboard";
import DashboardCard from "./DashboardCard";
import { BarChart, DonutChart, LineChart } from "./DashboardCharts";
import DateRangePicker from "./DateRangePicker";
import awaitingBg from "../../assets/icons/awaiting-bg.svg";
import awaitingStar from "../../assets/icons/awaiting-star.svg";
import onHoldBg from "../../assets/icons/on-hold-bg.svg";
import stoppedBg from "../../assets/icons/stopped-bg.svg";
import pauseBar from "../../assets/icons/pause-bar.svg";
import crossBar from "../../assets/icons/cross-bar.svg";
import ringAwaiting from "../../assets/icons/ring-awaiting.svg";
import ringOnHold from "../../assets/icons/ring-on-hold.svg";
import ringStopped from "../../assets/icons/ring-stopped.svg";
import "./TablesPage.css";

const CHART_COLORS = {
  primary: "#3b6ef6",
  secondary: "#9bb8f5",
  started: "#3b6ef6",
  completed: "#4fb3e8",
};

const PHASE_COLORS = ["#9bb8f5", "#6b93f0", "#3b6ef6", "#1a5fb4"];

const STATUS_LEGEND_COLORS = ["#3b6ef6", "#9bb8f5", "#d0d5e0"];

const SUMMARY_ICONS = {
  awaiting: {
    background: awaitingBg,
    ring: ringAwaiting,
    layout: "single",
    symbols: [{ src: awaitingStar }],
  },
  "on-hold": {
    background: onHoldBg,
    ring: ringOnHold,
    layout: "row",
    symbols: [{ src: pauseBar }, { src: pauseBar }],
  },
  stopped: {
    background: stoppedBg,
    ring: ringStopped,
    layout: "stack",
    symbols: [{ src: crossBar }, { src: crossBar, mirrored: true }],
  },
};

function SummaryIcon({ id }) {
  const icon = SUMMARY_ICONS[id];
  return (
    <span className="tables-summary__icon" aria-hidden="true">
      <img className="tables-summary__icon-bg" src={icon.background} alt="" />
      <span
        className={`tables-summary__icon-circle tables-summary__icon-circle--${icon.layout}`}
      >
        <img className="tables-summary__icon-ring" src={icon.ring} alt="" />
        {icon.symbols.map((symbol, index) => (
          <img
            key={index}
            className={
              symbol.mirrored
                ? "tables-summary__symbol tables-summary__symbol--mirrored"
                : "tables-summary__symbol"
            }
            src={symbol.src}
            alt=""
          />
        ))}
      </span>
    </span>
  );
}

function SummaryItem({ label, count, id }) {
  return (
    <li className={`tables-summary__item tables-summary__item--${id}`}>
      <SummaryIcon id={id} />
      <div>
        <p className="tables-summary__count">{count} studies</p>
        <p className="tables-summary__label">{label}</p>
      </div>
    </li>
  );
}

function Legend({ items }) {
  return (
    <ul className="tables-legend">
      {items.map((item) => (
        <li key={item.label} className="tables-legend__item">
          <span
            className="tables-legend__swatch"
            style={{ backgroundColor: item.color }}
          />
          <span>{item.label}</span>
          <span className="tables-legend__value">{item.value}</span>
        </li>
      ))}
    </ul>
  );
}

function pickAxisLabels(days) {
  const lastIndex = days.length - 1;
  const middleIndex = Math.floor(lastIndex / 2);
  return days.map((day, index) =>
    index === 0 || index === middleIndex || index === lastIndex ? day.label : "",
  );
}

const GRANULARITY_NOTES = {
  day: "Grouped by day",
  week: "Grouped by week",
  month: "Grouped by month",
};

function ChartLegend({ granularity }) {
  return (
    <div className="tables-chart-legend">
      <span className="tables-chart-legend__item">
        <span className="tables-chart-legend__line tables-chart-legend__line--solid" />
        Started: studies with a start date in the period
      </span>
      <span className="tables-chart-legend__item">
        <span className="tables-chart-legend__line tables-chart-legend__line--dotted" />
        Completed: studies finished in the period
      </span>
      <span className="tables-chart-legend__note">{GRANULARITY_NOTES[granularity]}</span>
    </div>
  );
}

function DashboardContent({ dashboard, range, bounds, onRangeChange }) {
  const yearLabels = dashboard.yearly.map((year) => year.label);

  return (
    <>
      <div className="tables-layout">
        <div className="tables-main">
          <ul className="tables-summary">
            {dashboard.summary.map((item) => (
              <SummaryItem key={item.id} {...item} />
            ))}
          </ul>
          <DashboardCard
            title="Total tests"
            subtitle="Testing results received in all areas"
            className="dashboard-card--plain"
            action={
              <DateRangePicker
                range={range}
                bounds={bounds}
                onChange={onRangeChange}
              />
            }
          >
            <LineChart
              labels={pickAxisLabels(dashboard.timeline.buckets)}
              ariaLabel={`Tests from ${range.from} to ${range.to}`}
              series={[
                {
                  label: "Started",
                  color: CHART_COLORS.started,
                  values: dashboard.timeline.buckets.map((bucket) => bucket.started),
                },
                {
                  label: "Completed",
                  color: CHART_COLORS.completed,
                  dashed: true,
                  values: dashboard.timeline.buckets.map((bucket) => bucket.completed),
                },
              ]}
            />
            <ChartLegend granularity={dashboard.timeline.granularity} />
          </DashboardCard>
        </div>

        <div className="tables-grid">
          <DashboardCard
            title="Total tested drugs"
            subtitle="Studies started by year"
          >
            <p className="tables-metric">{dashboard.testedDrugs.total}</p>
            <BarChart
              ariaLabel="Studies started by year"
              bars={dashboard.yearly.map((year) => ({
                label: year.label,
                segments: year.statusCounts.map((status, index) => ({
                  label: status.label,
                  value: status.value,
                  color: STATUS_LEGEND_COLORS[index],
                })),
              }))}
            />
            <Legend
              items={dashboard.testedDrugs.legend.map((item, index) => ({
                label: item.label,
                value: `${item.count} · ${item.percent}%`,
                color: STATUS_LEGEND_COLORS[index],
              }))}
            />
          </DashboardCard>

          <DashboardCard
            title="Completed studies"
            subtitle="Started and completed by year"
          >
            <p className="tables-metric">{dashboard.completedTotal}</p>
            <LineChart
              labels={yearLabels}
              ariaLabel="Started and completed studies by year"
              gridLines
              series={[
                {
                  label: "Started",
                  color: CHART_COLORS.primary,
                  values: dashboard.yearly.map((year) => year.started),
                },
                {
                  label: "Completed",
                  color: CHART_COLORS.secondary,
                  values: dashboard.yearly.map((year) => year.completed),
                },
              ]}
            />
            <Legend
              items={[
                { label: "Started by year", color: CHART_COLORS.primary },
                { label: "Completed by year", color: CHART_COLORS.secondary },
              ]}
            />
          </DashboardCard>

          <DashboardCard
            title="Testing process"
            subtitle="Studies by highest phase"
          >
            <div className="tables-donut-body">
              <DonutChart
                percent={dashboard.testingProcess.percent}
                segments={dashboard.testingProcess.segments}
              />
              <Legend
                items={dashboard.testingProcess.segments.map((segment, index) => ({
                  label: segment.label,
                  value: `${segment.percent}%`,
                  color: PHASE_COLORS[index],
                }))}
              />
            </div>
          </DashboardCard>

          <DashboardCard
            title="Participants"
            subtitle="Enrollment in studies"
          >
            <p className="tables-metric">
              {dashboard.participants.total.toLocaleString("en-US")}
            </p>
            <p className="tables-note">
              {dashboard.participants.percent}% of studies report enrollment
            </p>
          </DashboardCard>
        </div>
      </div>
    </>
  );
}

export default function TablesPage() {
  const { data, isLoading, error } = useGetStudiesQuery();
  const studies = useMemo(() => data ?? [], [data]);
  const bounds = useMemo(() => getDateBounds(studies), [studies]);
  const defaultRange = useMemo(() => getDefaultRange(), []);
  const [customRange, setCustomRange] = useState(null);
  const range = customRange ?? defaultRange;
  const dashboard = useMemo(
    () => buildDashboard(studies, range),
    [studies, range],
  );

  let content;
  if (isLoading) {
    content = <p className="tables-status">Loading data...</p>;
  } else if (error) {
    content = <p className="tables-status">Failed to load data.</p>;
  } else if (studies.length === 0) {
    content = <p className="tables-status">No data</p>;
  } else {
    content = (
      <DashboardContent
        dashboard={dashboard}
        range={range}
        bounds={bounds}
        onRangeChange={setCustomRange}
      />
    );
  }

  return (
    <main className="tables-page">
      <h1 className="tables-page__title">Testing Dashboard</h1>
      <p className="tables-page__subtitle">
        Uncover insights into your testing processes.
      </p>
      {content}
    </main>
  );
}
