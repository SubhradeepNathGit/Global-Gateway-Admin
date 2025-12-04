import React, { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { 
  Globe, 
  FileText, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  FileCheck,
  ArrowRight,
  File,
  AlertCircle,
  FilePlus,
  Download,
  Bell
} from "lucide-react";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
  Legend
);

// UserChart Component - Applications Over Time
function UserChart() {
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
    <div className="w-full h-full min-h-[200px] sm:min-h-[250px]">
      <Line data={chartData} options={chartOptions} />
    </div>
  );
}

// RevenueChart Component - Approval Rate
function RevenueChart() {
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
    <div className="w-full h-full min-h-[200px] sm:min-h-[250px]">
      <Line data={chartData} options={chartOptions} />
    </div>
  );
}

// SmallCard Component
function SmallCard({ title, value, Icon, trend }) {
  return (
    <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800/70 transition-all hover:shadow-lg hover:shadow-blue-500/5">
      <div className="flex items-start justify-between mb-2">
        <div className="text-xs sm:text-sm text-slate-400">{title}</div>
        {Icon && <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />}
      </div>
      <div className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-1">{value}</div>
      {trend && (
        <div className={`text-xs sm:text-sm font-medium ${trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
          {trend} from last month
        </div>
      )}
    </div>
  );
}

// StatCard Component
function StatCard({ title, value, delta, children }) {
  return (
    <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600/50 transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
        <div>
          <div className="text-xs sm:text-sm text-slate-400 mb-1">{title}</div>
          <div className="text-2xl sm:text-3xl font-semibold text-white">{value}</div>
        </div>
        <div className={`text-sm sm:text-base font-medium ${delta.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
          {delta}
        </div>
      </div>
      <div className="h-48 sm:h-56 lg:h-64">{children}</div>
    </div>
  );
}

// Main Dashboard Component
export default function Dashboard() {
  return (
    <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-blue-600/20 border border-blue-500/30">
              <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Visa Immigration Dashboard
              </h1>
              <p className="text-sm sm:text-base text-slate-400 mt-1">
                Track applications, approvals, and processing times
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <SmallCard 
            title="Total Applications" 
            value="3,847" 
            Icon={FileText}
            trend="+12.5%"
          />
          <SmallCard 
            title="Approved Visas" 
            value="3,128" 
            Icon={CheckCircle}
            trend="+8.3%"
          />
          <SmallCard 
            title="Pending Review" 
            value="542" 
            Icon={Clock}
            trend="-5.2%"
          />
          <SmallCard 
            title="Success Rate" 
            value="92%" 
            Icon={TrendingUp}
            trend="+2.1%"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Charts Section */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <StatCard title="Application Volume" value="3,847" delta="+12.5%">
              <UserChart />
            </StatCard>

            <StatCard title="Approval Rate" value="92%" delta="+2.1%">
              <RevenueChart />
            </StatCard>
          </div>

          {/* Sidebar Section */}
          <div className="space-y-4 sm:space-y-6">
            {/* Recent Activity */}
            <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-800/50 border border-slate-700/50">
              <div className="text-sm sm:text-base font-medium text-slate-300 mb-3 sm:mb-4">
                Recent Activity
              </div>
              <ul className="text-xs sm:text-sm space-y-2 sm:space-y-3 text-slate-200">
                <li className="flex items-start gap-2 pb-2 border-b border-slate-700/50">
                  <FileCheck className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Work visa approved — ID: #VW-2847</span>
                </li>
                <li className="flex items-start gap-2 pb-2 border-b border-slate-700/50">
                  <ArrowRight className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                  <span>Student visa under review — ID: #VS-1923</span>
                </li>
                <li className="flex items-start gap-2 pb-2 border-b border-slate-700/50">
                  <File className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <span>New application submitted — ID: #VT-3001</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <span>Document required — ID: #VW-2756</span>
                </li>
              </ul>
            </div>

            {/* Processing Times */}
            <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-800/50 border border-slate-700/50">
              <div className="text-sm sm:text-base font-medium text-slate-300 mb-3 sm:mb-4">
                Average Processing Times
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs sm:text-sm mb-1">
                    <span className="text-slate-400">Work Visa</span>
                    <span className="text-white font-medium">45 days</span>
                  </div>
                  <div className="w-full bg-slate-700/30 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs sm:text-sm mb-1">
                    <span className="text-slate-400">Student Visa</span>
                    <span className="text-white font-medium">30 days</span>
                  </div>
                  <div className="w-full bg-slate-700/30 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '50%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs sm:text-sm mb-1">
                    <span className="text-slate-400">Tourist Visa</span>
                    <span className="text-white font-medium">15 days</span>
                  </div>
                  <div className="w-full bg-slate-700/30 rounded-full h-2">
                    <div className="bg-cyan-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-800/50 border border-slate-700/50">
              <div className="text-sm sm:text-base font-medium text-slate-300 mb-3 sm:mb-4">
                Quick Actions
              </div>
              <div className="flex flex-col gap-2 sm:gap-3">
                <button className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 border border-blue-500/30 text-white text-sm sm:text-base transition-all active:scale-95 font-medium flex items-center justify-center gap-2">
                  <FilePlus className="w-4 h-4" />
                  New Application
                </button>
                <button className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 text-white text-sm sm:text-base transition-all active:scale-95 flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Export Report
                </button>
                <button className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 text-white text-sm sm:text-base transition-all active:scale-95 flex items-center justify-center gap-2">
                  <Bell className="w-4 h-4" />
                  View Alerts
                </button>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
}