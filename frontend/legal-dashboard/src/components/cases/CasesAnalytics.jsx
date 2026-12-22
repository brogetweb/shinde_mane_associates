
import { useMemo } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

const COLORS = [
  "#702C3B",
  "#C6A477",
  "#758C83",
  "#D18B69",
  "#493B32",
  "#A8A77A",
];

const getCaseValue = (item, keys) => {
  for (const key of keys) {
    const value = item?.[key];

    if (value !== undefined && value !== null && value !== "") {
      return value;
    }
  }

  return "";
};

const getDate = (value) => {
  if (!value) return null;

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
};

const getMonthKey = (date) => {
  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}`;
};

const getMonthLabel = (date) =>
  date.toLocaleDateString("en-IN", {
    month: "short",
    year: "2-digit",
  });

export default function CasesAnalytics({ cases = [] }) {
  const analytics = useMemo(() => {
    const safeCases = Array.isArray(cases)
      ? cases.map((item) => item?.data || item).filter(Boolean)
      : [];

    /* ===============================
       1. CASES BY STATUS
    =============================== */

    const statusCounts = {};

    safeCases.forEach((item) => {
      const rawStatus = getCaseValue(item, [
        "status",
        "caseStatus",
      ]);

      const status = String(rawStatus || "Unknown")
        .trim()
        .toLowerCase();

      const labels = {
        pending: "Pending",
        active: "Active",
        "in progress": "In Progress",
        in_progress: "In Progress",
        ongoing: "In Progress",
        completed: "Completed",
        closed: "Closed",
        rejected: "Rejected",
        cancelled: "Cancelled",
      };

      const label =
        labels[status] ||
        status.charAt(0).toUpperCase() + status.slice(1);

      statusCounts[label] = (statusCounts[label] || 0) + 1;
    });

    const statusData = Object.entries(statusCounts).map(
      ([name, value]) => ({
        name,
        value,
      })
    );

    /* ===============================
       2. MONTHLY CASE REGISTRATIONS
       Last 6 months
    =============================== */

    const now = new Date();
    const monthlyMap = {};

    for (let i = 5; i >= 0; i--) {
      const date = new Date(
        now.getFullYear(),
        now.getMonth() - i,
        1
      );

      const key = getMonthKey(date);

      monthlyMap[key] = {
        month: getMonthLabel(date),
        cases: 0,
      };
    }

    safeCases.forEach((item) => {
      const rawDate = getCaseValue(item, [
        "createdAt",
        "registrationDate",
        "filingDate",
        "caseDate",
      ]);

      const date = getDate(rawDate);

      if (!date) return;

      const key = getMonthKey(date);

      if (monthlyMap[key]) {
        monthlyMap[key].cases += 1;
      }
    });

    const monthlyData = Object.values(monthlyMap);

    /* ===============================
       3. CASES BY TYPE
    =============================== */

    const typeCounts = {};

    safeCases.forEach((item) => {
      const rawType = getCaseValue(item, [
        "caseType",
        "type",
        "category",
      ]);

      const type = String(rawType || "Other").trim();

      typeCounts[type] = (typeCounts[type] || 0) + 1;
    });

    const typeData = Object.entries(typeCounts)
      .map(([name, total]) => ({
        name,
        total,
      }))
      .sort((a, b) => b.total - a.total);

    /* ===============================
       4. HEARING OVERVIEW
       Next 6 months
    =============================== */

    const hearingMap = {};

    for (let i = 0; i < 6; i++) {
      const date = new Date(
        now.getFullYear(),
        now.getMonth() + i,
        1
      );

      const key = getMonthKey(date);

      hearingMap[key] = {
        month: getMonthLabel(date),
        hearings: 0,
      };
    }

    safeCases.forEach((item) => {
      const rawDate = getCaseValue(item, [
        "nextHearingDate",
        "hearingDate",
        "nextHearing",
      ]);

      const date = getDate(rawDate);

      if (!date) return;

      const key = getMonthKey(date);

      if (hearingMap[key]) {
        hearingMap[key].hearings += 1;
      }
    });

    const hearingData = Object.values(hearingMap);

    const totalHearings = hearingData.reduce(
      (sum, item) => sum + item.hearings,
      0
    );

    return {
      totalCases: safeCases.length,
      statusData,
      monthlyData,
      typeData,
      hearingData,
      totalHearings,
    };
  }, [cases]);

  const hasCases = analytics.totalCases > 0;

  return (
    <section className="cases-analytics">
      <div className="cases-analytics-header">
        <div>
          <span className="analytics-eyebrow">
            PERFORMANCE OVERVIEW
          </span>

          <h2>Cases Analytics</h2>

          <p>
            Insights into case registrations, status,
            categories and hearing schedules.
          </p>
        </div>

        <div className="analytics-total">
          <span>Total Cases</span>
          <strong>{analytics.totalCases}</strong>
        </div>
      </div>

      {!hasCases ? (
        <div className="analytics-empty">
          No case records available to display analytics.
        </div>
      ) : (
        <div className="cases-analytics-grid">
          {/* CASE STATUS */}

          <div className="analytics-card">
            <div className="analytics-card-heading">
              <div>
                <h3>Cases by Status</h3>
                <p>Current case distribution</p>
              </div>
            </div>

            {analytics.statusData.length ? (
              <div className="analytics-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics.statusData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="46%"
                      innerRadius={62}
                      outerRadius={95}
                      paddingAngle={3}
                    >
                      {analytics.statusData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      iconType="circle"
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="analytics-empty-small">
                No status information available.
              </div>
            )}
          </div>

          {/* MONTHLY REGISTRATION */}

          <div className="analytics-card">
            <div className="analytics-card-heading">
              <div>
                <h3>Monthly Registrations</h3>
                <p>Cases registered in the last 6 months</p>
              </div>
            </div>

            <div className="analytics-chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={analytics.monthlyData}
                  margin={{
                    top: 15,
                    right: 10,
                    left: -20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#EAE2D8"
                  />

                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#756B65", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: "#756B65", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip />

                  <Bar
                    dataKey="cases"
                    name="Registered Cases"
                    fill="#702C3B"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={42}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* CASE TYPES */}

          <div className="analytics-card analytics-wide-card">
            <div className="analytics-card-heading">
              <div>
                <h3>Cases by Type</h3>
                <p>Distribution across practice categories</p>
              </div>
            </div>

            {analytics.typeData.length ? (
              <div
                className="analytics-chart"
                style={{
                  height: Math.max(
                    260,
                    analytics.typeData.length * 48
                  ),
                }}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={analytics.typeData}
                    layout="vertical"
                    margin={{
                      top: 5,
                      right: 25,
                      left: 15,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      horizontal={false}
                      stroke="#EAE2D8"
                    />

                    <XAxis
                      type="number"
                      allowDecimals={false}
                      tick={{ fill: "#756B65", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <YAxis
                      type="category"
                      dataKey="name"
                      width={110}
                      tick={{ fill: "#493B32", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip />

                    <Bar
                      dataKey="total"
                      name="Total Cases"
                      fill="#C6A477"
                      radius={[0, 6, 6, 0]}
                      maxBarSize={24}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="analytics-empty-small">
                No case types available.
              </div>
            )}
          </div>

          {/* HEARING OVERVIEW */}

          <div className="analytics-card analytics-wide-card">
            <div className="analytics-card-heading">
              <div>
                <h3>Hearing Overview</h3>
                <p>Scheduled hearings over the next 6 months</p>
              </div>

              <div className="hearing-total">
                <strong>{analytics.totalHearings}</strong>
                <span>Scheduled</span>
              </div>
            </div>

            <div className="analytics-chart">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={analytics.hearingData}
                  margin={{
                    top: 15,
                    right: 15,
                    left: -20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#EAE2D8"
                  />

                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#756B65", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: "#756B65", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="hearings"
                    name="Hearings"
                    stroke="#702C3B"
                    strokeWidth={3}
                    dot={{
                      r: 5,
                      fill: "#C6A477",
                      stroke: "#702C3B",
                      strokeWidth: 2,
                    }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
