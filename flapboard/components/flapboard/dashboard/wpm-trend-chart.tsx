'use client'

import React, { useState } from 'react'
import type { ProgressTrendsDto, TrendHistoryPointDto } from '@/lib/api/progress'
import { TrendingUp, TrendingDown, Minus, Info, Activity, AlertCircle } from 'lucide-react'

interface WpmTrendChartProps {
  trends: ProgressTrendsDto
}

export function WpmTrendChart({ trends }: WpmTrendChartProps) {
  const [hoveredPoint, setHoveredPoint] = useState<TrendHistoryPointDto | null>(null)
  const points = trends.historyPoints || []

  if (points.length === 0) {
    return null
  }

  // Chart dimensions & scaling
  const width = 800
  const height = 240
  const paddingLeft = 45
  const paddingRight = 20
  const paddingTop = 25
  const paddingBottom = 35

  const chartWidth = width - paddingLeft - paddingRight
  const chartHeight = height - paddingTop - paddingBottom

  const wpms = points.map((p) => p.wpm)
  const minWpm = Math.max(0, Math.floor(Math.min(...wpms) / 10) * 10 - 10)
  const maxWpm = Math.ceil(Math.max(...wpms, 60) / 10) * 10 + 10

  const getX = (index: number) => {
    if (points.length === 1) return paddingLeft + chartWidth / 2
    return paddingLeft + (index / (points.length - 1)) * chartWidth
  }

  const getY = (wpm: number) => {
    const range = maxWpm - minWpm || 1
    return paddingTop + chartHeight - ((wpm - minWpm) / range) * chartHeight
  }

  // Generate SVG path for line
  const pathD = points.reduce((acc, point, i) => {
    const x = getX(i)
    const y = getY(point.wpm)
    return i === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`
  }, '')

  // Generate area gradient path
  const areaD = points.length > 1
    ? `${pathD} L ${getX(points.length - 1)} ${paddingTop + chartHeight} L ${getX(0)} ${paddingTop + chartHeight} Z`
    : ''

  // Trend status config
  const statusConfig = {
    IMPROVING: {
      label: 'IMPROVING',
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
      icon: TrendingUp,
    },
    STABLE: {
      label: 'STABLE',
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
      icon: Minus,
    },
    DECLINING: {
      label: 'DECLINING',
      color: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
      icon: TrendingDown,
    },
    INSUFFICIENT_DATA: {
      label: 'CALIBRATING',
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      icon: AlertCircle,
    },
  }[trends.trendStatus] || {
    label: trends.trendStatus,
    color: 'text-neutral-400 bg-neutral-800 border-neutral-700',
    icon: Info,
  }

  const StatusIcon = statusConfig.icon

  // Y-axis grid marks
  const yTicks = [minWpm, Math.round((minWpm + maxWpm) / 2), maxWpm]

  return (
    <div className="rounded-xl border border-white/10 bg-[#121316] p-5 shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-white/5 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-amber-400" />
            <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-neutral-100">
              Velocity Trajectory & Trend Analysis
            </h3>
          </div>
          <p className="mt-1 text-xs text-neutral-400">
            {trends.trendMessage}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold ${statusConfig.color}`}>
            <StatusIcon className="h-3.5 w-3.5" />
            <span>{statusConfig.label}</span>
          </div>
        </div>
      </div>

      {/* SVG Chart Area */}
      <div className="relative mt-4 w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible select-none"
        >
          <defs>
            <linearGradient id="wpmGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Grid lines */}
          {yTicks.map((tickVal) => {
            const y = getY(tickVal)
            return (
              <g key={tickVal}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={width - paddingRight}
                  y2={y}
                  stroke="rgba(255,255,255,0.07)"
                  strokeDasharray="4 4"
                />
                <text
                  x={paddingLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#737373"
                  className="font-mono text-[10px]"
                >
                  {tickVal}
                </text>
              </g>
            )
          })}

          {/* Fill area */}
          {areaD && <path d={areaD} fill="url(#wpmGradient)" />}

          {/* Line */}
          {pathD && (
            <path
              d={pathD}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#glow)"
            />
          )}

          {/* Data Points */}
          {points.map((point, index) => {
            const x = getX(index)
            const y = getY(point.wpm)
            const isHovered = hoveredPoint?.sessionId === point.sessionId

            return (
              <g key={point.sessionId} className="cursor-pointer">
                {/* Invisible hover target */}
                <circle
                  cx={x}
                  cy={y}
                  r="12"
                  fill="transparent"
                  onMouseEnter={() => setHoveredPoint(point)}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
                {/* Visual point */}
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 6 : 3.5}
                  fill={isHovered ? '#fbbf24' : '#f59e0b'}
                  stroke="#121316"
                  strokeWidth="2"
                  className="transition-all duration-150"
                />
              </g>
            )
          })}

          {/* X Axis labels */}
          {points.map((point, index) => {
            // Show every few points if crowded
            const showLabel = points.length <= 10 || index === 0 || index === points.length - 1 || index % Math.ceil(points.length / 8) === 0
            if (!showLabel) return null
            const x = getX(index)
            return (
              <text
                key={point.sessionId}
                x={x}
                y={height - 10}
                textAnchor="middle"
                fill="#525252"
                className="font-mono text-[9px]"
              >
                #{point.testIndex}
              </text>
            )
          })}
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoveredPoint && (
          <div className="pointer-events-none absolute top-2 right-2 rounded-lg border border-amber-500/40 bg-neutral-950/95 p-3 shadow-xl backdrop-blur-md">
            <div className="font-mono text-[11px] font-bold text-amber-400">
              Test #{hoveredPoint.testIndex} · {hoveredPoint.mode}
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-xl font-black text-neutral-100">
                {hoveredPoint.wpm} <span className="text-xs font-normal text-neutral-400">WPM</span>
              </span>
              <span className="font-mono text-xs text-emerald-400">
                {hoveredPoint.accuracy}% acc
              </span>
            </div>
            <div className="mt-1 text-[10px] font-mono text-neutral-500">
              {new Date(hoveredPoint.completedAt).toLocaleString()}
            </div>
          </div>
        )}
      </div>

      {/* Speed vs Accuracy Relationship Insight Banner */}
      <div className="mt-4 rounded-lg border border-white/5 bg-neutral-900/50 p-3 flex items-start gap-2.5">
        <Info className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
        <div className="text-xs text-neutral-300">
          <span className="font-mono font-semibold text-cyan-400 mr-1">// Speed & Accuracy Dynamics:</span>
          {trends.speedAccuracyInsight}
        </div>
      </div>
    </div>
  )
}
