import React, { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Filler,
  Legend,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import { 
  TrendingUp, 
  Users, 
  Globe, 
  FileCheck,
  Calendar,
  Target,
  BarChart3,
  PieChart
} from "lucide-react";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Filler,
  Legend
);

// Application Trend Chart
function ApplicationTrendChart() {
  const chartData = useMemo(
    () => ({
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      datasets: [
        {
          label: "Applications",
          data: [120, 200, 150, 280, 190, 320, 280, 350, 310, 420, 380, 450],
          fill: true,
          backgroundColor: (context) => {
            const ctx = context.chart.ctx;
            const gradient = ctx.createLinearGradient(0, 0, 0, 300);
            gradient.addColorStop(0, "rgba(59, 130, 246, 0.25)");
            gradient.addColorStop(0.5, "rgba(59, 130, 246, 0.1)");
            gradient.addColorStop(1, "rgba(59, 130, 246, 0)");
            return gradient;
          },
          borderColor: "#3b82f6",
          borderWidth: 3,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: "#3b82f6",
          pointHoverBorderColor: "#fff",
          pointHoverBorderWidth: 3,
          pointHitRadius: 10,
        },
      ],
    }),
    []
  );

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: "index",
        intersect: false,
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          enabled: true,
          backgroundColor: "rgba(17, 24, 39, 0.95)",
          titleColor: "#fff",
          bodyColor: "#cbd5e1",
          borderColor: "rgba(59, 130, 246, 0.3)",
          borderWidth: 1,
          padding: 12,
          displayColors: false,
          titleFont: { size: 13, weight: "600" },
          bodyFont: { size: 14, weight: "bold" },
          callbacks: {
            label: function (context) {
              return "Applications: " + context.parsed.y.toLocaleString();
            },
          },
        },
      },
      scales: {
        x: {
          ticks: {
            color: "#94a3b8",
            font: { size: 11, weight: "500" },
            padding: 8,
          },
          grid: { color: "rgba(255, 255, 255, 0.05)", drawBorder: false },
          border: { display: false },
        },
        y: {
          ticks: {
            color: "#94a3b8",
            font: { size: 11, weight: "500" },
            padding: 8,
            callback: function (value) {
              return value >= 1000 ? (value / 1000).toFixed(1) + "k" : value;
            },
          },
          grid: { color: "rgba(255, 255, 255, 0.05)", drawBorder: false },
          border: { display: false },
          beginAtZero: true,
        },
      },
      animation: { duration: 750, easing: "easeInOutQuart" },
    }),
    []
  );

  return (
    <div className="w-full h-full min-h-[250px]">
      <Line data={chartData} options={chartOptions} />
    </div>
  );
}

// Approval Rate Chart
function ApprovalRateChart() {
  const chartData = useMemo(
    () => ({
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      datasets: [
        {
          label: "Approval Rate",
          data: [72, 75, 68, 78, 82, 85, 81, 87, 89, 86, 90, 92],
          fill: true,
          backgroundColor: (context) => {
            const ctx = context.chart.ctx;
            const gradient = ctx.createLinearGradient(0, 0, 0, 300);
            gradient.addColorStop(0, "rgba(6, 182, 212, 0.3)");
            gradient.addColorStop(0.5, "rgba(6, 182, 212, 0.1)");
            gradient.addColorStop(1, "rgba(6, 182, 212, 0)");
            return gradient;
          },
          borderColor: "#06b6d4",
          borderWidth: 2.5,
          tension: 0.4,
          pointBackgroundColor: "#06b6d4",
          pointBorderColor: "#fff",
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: "#06b6d4",
          pointHoverBorderColor: "#fff",
          pointHoverBorderWidth: 3,
        },
      ],
    }),
    []
  );

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: "index",
        intersect: false,
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          enabled: true,
          backgroundColor: "rgba(17, 24, 39, 0.95)",
          titleColor: "#fff",
          bodyColor: "#cbd5e1",
          borderColor: "rgba(6, 182, 212, 0.3)",
          borderWidth: 1,
          padding: 12,
          displayColors: false,
          titleFont: { size: 13, weight: "600" },
          bodyFont: { size: 14, weight: "bold" },
          callbacks: {
            label: function (context) {
              return "Approval Rate: " + context.parsed.y + "%";
            },
          },
        },
      },
      scales: {
        x: {
          ticks: {
            color: "#94a3b8",
            font: { size: 11, weight: "500" },
            padding: 8,
          },
          grid: { color: "rgba(255, 255, 255, 0.05)", drawBorder: false },
          border: { display: false },
        },
        y: {
          ticks: {
            color: "#94a3b8",
            font: { size: 11, weight: "500" },
            padding: 8,
            callback: function (value) {
              return value + "%";
            },
          },
          grid: { color: "rgba(255, 255, 255, 0.05)", drawBorder: false },
          border: { display: false },
          beginAtZero: false,
          min: 60,
          max: 100,
        },
      },
      animation: { duration: 750, easing: "easeInOutQuart" },
    }),
    []
  );

  return (
    <div className="w-full h-full min-h-[250px]">
      <Line data={chartData} options={chartOptions} />
    </div>
  );
}

// Visa Type Distribution Chart
function VisaTypeChart() {
  const chartData = useMemo(
    () => ({
      labels: ["Work", "Student", "Tourist", "Family", "Business"],
      datasets: [
        {
          label: "Applications by Type",
          data: [1450, 980, 620, 450, 347],
          backgroundColor: [
            "rgba(59, 130, 246, 0.8)",
            "rgba(16, 185, 129, 0.8)",
            "rgba(6, 182, 212, 0.8)",
            "rgba(245, 158, 11, 0.8)",
            "rgba(139, 92, 246, 0.8)",
          ],
          borderColor: [
            "#3b82f6",
            "#10b981",
            "#06b6d4",
            "#f59e0b",
            "#8b5cf6",
          ],
          borderWidth: 2,
        },
      ],
    }),
    []
  );

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: "bottom",
          labels: {
            color: "#94a3b8",
            padding: 15,
            font: { size: 11, weight: "500" },
          },
        },
        tooltip: {
          enabled: true,
          backgroundColor: "rgba(17, 24, 39, 0.95)",
          titleColor: "#fff",
          bodyColor: "#cbd5e1",
          borderColor: "rgba(59, 130, 246, 0.3)",
          borderWidth: 1,
          padding: 12,
          bodyFont: { size: 13, weight: "600" },
          callbacks: {
            label: function (context) {
              return context.label + ": " + context.parsed.toLocaleString();
            },
          },
        },
      },
      animation: { duration: 750, easing: "easeInOutQuart" },
    }),
    []
  );

  return (
    <div className="w-full h-full min-h-[250px] flex items-center justify-center">
      <Doughnut data={chartData} options={chartOptions} />
    </div>
  );
}

// Monthly Comparison Bar Chart
function MonthlyComparisonChart() {
  const chartData = useMemo(
    () => ({
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [
        {
          label: "2024",
          data: [320, 380, 310, 420, 380, 450],
          backgroundColor: "rgba(59, 130, 246, 0.8)",
          borderColor: "#3b82f6",
          borderWidth: 2,
        },
        {
          label: "2023",
          data: [280, 310, 290, 350, 320, 380],
          backgroundColor: "rgba(100, 116, 139, 0.5)",
          borderColor: "#64748b",
          borderWidth: 2,
        },
      ],
    }),
    []
  );

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: "index",
        intersect: false,
      },
      plugins: {
        legend: {
          display: true,
          position: "top",
          align: "end",
          labels: {
            color: "#94a3b8",
            padding: 15,
            font: { size: 11, weight: "500" },
            usePointStyle: true,
            pointStyle: "circle",
          },
        },
        tooltip: {
          enabled: true,
          backgroundColor: "rgba(17, 24, 39, 0.95)",
          titleColor: "#fff",
          bodyColor: "#cbd5e1",
          borderColor: "rgba(59, 130, 246, 0.3)",
          borderWidth: 1,
          padding: 12,
          bodyFont: { size: 13, weight: "600" },
        },
      },
      scales: {
        x: {
          ticks: {
            color: "#94a3b8",
            font: { size: 11, weight: "500" },
            padding: 8,
          },
          grid: { color: "rgba(255, 255, 255, 0.05)", drawBorder: false },
          border: { display: false },
        },
        y: {
          ticks: {
            color: "#94a3b8",
            font: { size: 11, weight: "500" },
            padding: 8,
          },
          grid: { color: "rgba(255, 255, 255, 0.05)", drawBorder: false },
          border: { display: false },
          beginAtZero: true,
        },
      },
      animation: { duration: 750, easing: "easeInOutQuart" },
    }),
    []
  );

  return (
    <div className="w-full h-full min-h-[250px]">
      <Bar data={chartData} options={chartOptions} />
    </div>
  );
}

// Metric Card Component
function MetricCard({ title, value, change, Icon, iconColor }) {
  const isPositive = change.startsWith("+");
  
  return (
    <div className="p-5 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800/70 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2 rounded-lg ${iconColor}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className={`text-sm font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {change}
        </span>
      </div>
      <div className="text-slate-400 text-sm mb-1">{title}</div>
      <div className="text-2xl font-bold text-white">{value}</div>
    </div>
  );
}

// Chart Card Component
function ChartCard({ title, subtitle, children, actions }) {
  return (
    <div className="p-5 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600/50 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-white mb-1">{title}</h3>
          {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
        </div>
        {actions && <div className="flex gap-2">{actions}</div>}
      </div>
      <div className="h-64 lg:h-80">{children}</div>
    </div>
  );
}

// Main Analytics Component
export default function Analytics() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Analytics</h1>
          <p className="text-slate-400">Deep insights into visa applications and trends</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 text-white text-sm transition-all flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Last 12 months
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Applications"
          value="3,847"
          change="+12.5%"
          Icon={Users}
          iconColor="bg-blue-500/20 text-blue-400"
        />
        <MetricCard
          title="Approval Rate"
          value="92%"
          change="+2.1%"
          Icon={FileCheck}
          iconColor="bg-green-500/20 text-green-400"
        />
        <MetricCard
          title="Avg. Processing Time"
          value="32 days"
          change="-3.5%"
          Icon={TrendingUp}
          iconColor="bg-cyan-500/20 text-cyan-400"
        />
        <MetricCard
          title="Countries Served"
          value="45"
          change="+5"
          Icon={Globe}
          iconColor="bg-amber-500/20 text-amber-400"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Application Trends */}
        <ChartCard
          title="Application Trends"
          subtitle="Monthly application volume over the year"
        >
          <ApplicationTrendChart />
        </ChartCard>

        {/* Approval Rate */}
        <ChartCard
          title="Approval Rate Trends"
          subtitle="Success rate percentage by month"
        >
          <ApprovalRateChart />
        </ChartCard>

        {/* Year Comparison */}
        <ChartCard
          title="Year-over-Year Comparison"
          subtitle="Compare current vs previous year performance"
        >
          <MonthlyComparisonChart />
        </ChartCard>

        {/* Visa Type Distribution */}
        <ChartCard
          title="Visa Type Distribution"
          subtitle="Applications breakdown by visa category"
        >
          <VisaTypeChart />
        </ChartCard>
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-3">
            <Target className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-white">Top Performing Category</h3>
          </div>
          <p className="text-2xl font-bold text-white mb-1">Work Visa</p>
          <p className="text-sm text-slate-400">1,450 applications • 94% approval rate</p>
        </div>

        <div className="p-5 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-3">
            <BarChart3 className="w-5 h-5 text-green-400" />
            <h3 className="font-semibold text-white">Best Month</h3>
          </div>
          <p className="text-2xl font-bold text-white mb-1">December</p>
          <p className="text-sm text-slate-400">450 applications • 18% increase</p>
        </div>

        <div className="p-5 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-3">
            <PieChart className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold text-white">Market Share</h3>
          </div>
          <p className="text-2xl font-bold text-white mb-1">38%</p>
          <p className="text-sm text-slate-400">Leading visa service provider</p>
        </div>
      </div>
    </div>
  );
}