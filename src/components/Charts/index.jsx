// src/components/Charts/index.jsx
// 基于 Recharts 的统计图表：每月发文量柱状图、分类占比饼图
import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';
import { parseDateParts } from '../../utils/helpers';

const CATEGORY_PIE_COLORS = ['#6366f1', '#06b6d4', '#f59e0b', '#a855f7', '#10b981', '#ec4899', '#64748b'];

const pad = (n) => String(n).padStart(2, '0');

// 每月发文量柱状图
export function MonthlyBarChart({ posts = [] }) {
  const { isDark } = useTheme();

  const data = useMemo(() => {
    const map = {};
    posts.forEach((post) => {
      const { year, month } = parseDateParts(post.date);
      const key = `${year}-${pad(month)}`;
      map[key] = (map[key] || 0) + 1;
    });
    return Object.keys(map)
      .sort()
      .map((key) => ({
        month: key,
        label: `${key.slice(2, 4)}/${key.slice(5, 7)}`,
        count: map[key],
      }));
  }, [posts]);

  const axisColor = isDark ? '#8c8c8c' : '#8c8c8c';
  const gridColor = isDark ? '#303030' : '#f0f0f0';

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 12, fill: axisColor }}
          tickLine={false}
          axisLine={{ stroke: gridColor }}
        />
        <YAxis
          allowDecimals={false}
          tick={{ fontSize: 12, fill: axisColor }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          cursor={{ fill: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(99,102,241,0.06)' }}
          contentStyle={{
            borderRadius: 8,
            border: `1px solid ${isDark ? '#424242' : '#e5e7eb'}`,
            background: isDark ? '#1f1f1f' : '#ffffff',
            color: isDark ? '#e5e7eb' : '#1f2937',
          }}
          formatter={(value) => [`${value} 篇`, '发文量']}
          labelFormatter={(label) => `20${label} 月`}
        />
        <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={34} fill="#6366f1" />
      </BarChart>
    </ResponsiveContainer>
  );
}

// 分类占比饼图
export function CategoryPieChart({ posts = [] }) {
  const { isDark } = useTheme();

  const data = useMemo(() => {
    const map = {};
    posts.forEach((post) => {
      const key = post.category || '未分类';
      map[key] = (map[key] || 0) + 1;
    });
    return Object.keys(map).map((name) => ({ name, value: map[name] }));
  }, [posts]);

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={52}
          outerRadius={84}
          paddingAngle={3}
          cornerRadius={4}
        >
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={CATEGORY_PIE_COLORS[index % CATEGORY_PIE_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            borderRadius: 8,
            border: `1px solid ${isDark ? '#424242' : '#e5e7eb'}`,
            background: isDark ? '#1f1f1f' : '#ffffff',
            color: isDark ? '#e5e7eb' : '#1f2937',
          }}
          formatter={(value, name) => [`${value} 篇`, name]}
        />
        <Legend
          verticalAlign="bottom"
          iconType="circle"
          wrapperStyle={{ fontSize: 12, color: isDark ? '#d9d9d9' : '#4b5563' }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
