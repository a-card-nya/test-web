import { useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ChartOptions,
  ChartData
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { RecommendedCard } from '../../types/recommendation'
import Card from '../common/Card'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface MonthlySpendingChartProps {
  recommendedCards: RecommendedCard[]
  currentSpending: number
  className?: string
}

const MonthlySpendingChart = ({ 
  recommendedCards, 
  currentSpending, 
  className = '' 
}: MonthlySpendingChartProps) => {
  const chartRef = useRef<ChartJS<'line'>>(null)

  // Generate 12 months of data
  const months = [
    '1월', '2월', '3월', '4월', '5월', '6월',
    '7월', '8월', '9월', '10월', '11월', '12월'
  ]

  // Simulate slight variations in monthly spending (±5%)
  const generateMonthlyData = (baseAmount: number) => {
    return months.map(() => {
      const variation = (Math.random() - 0.5) * 0.1 // ±5% variation
      return Math.round(baseAmount * (1 + variation))
    })
  }

  const bestCard = recommendedCards[0]
  
  const chartData: ChartData<'line'> = {
    labels: months,
    datasets: [
      {
        label: '현재 교통비',
        data: generateMonthlyData(currentSpending),
        borderColor: 'rgba(239, 68, 68, 1)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgba(239, 68, 68, 1)',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
      ...(bestCard ? [{
        label: `${bestCard.name} (추천)`,
        data: generateMonthlyData(bestCard.estimatedMonthlySpending),
        borderColor: 'rgba(34, 197, 94, 1)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgba(34, 197, 94, 1)',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      }] : [])
    ]
  }

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 14
          }
        }
      },
      title: {
        display: true,
        text: '연간 교통비 추이 비교',
        font: {
          size: 18,
          weight: 'bold'
        },
        color: '#1f2937',
        padding: {
          bottom: 20
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        borderColor: '#374151',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          label: function(context) {
            const value = context.parsed.y
            return `${context.dataset.label}: ${value.toLocaleString()}원`
          },
          afterBody: function(tooltipItems) {
            if (tooltipItems.length === 2) {
              const current = tooltipItems[0].parsed.y
              const recommended = tooltipItems[1].parsed.y
              const savings = current - recommended
              if (savings > 0) {
                return [`절약 금액: ${savings.toLocaleString()}원`]
              }
            }
            return []
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: '#6b7280',
          font: {
            size: 12
          }
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(156, 163, 175, 0.2)'
        },
        ticks: {
          color: '#6b7280',
          font: {
            size: 12
          },
          callback: function(value) {
            return `${Number(value).toLocaleString()}원`
          }
        }
      }
    },
    // Mobile-friendly interactions
    onHover: (event, activeElements) => {
      if (event.native?.target) {
        (event.native.target as HTMLElement).style.cursor = 
          activeElements.length > 0 ? 'pointer' : 'default'
      }
    }
  }

  // Handle chart resize for mobile
  useEffect(() => {
    const handleResize = () => {
      if (chartRef.current) {
        chartRef.current.resize()
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (!bestCard) {
    return (
      <Card className={className}>
        <div className="text-center py-8">
          <div className="text-4xl mb-4">📈</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            비교할 데이터가 없습니다
          </h3>
          <p className="text-gray-600">
            추천 카드가 없어 연간 추이 차트를 표시할 수 없습니다.
          </p>
        </div>
      </Card>
    )
  }

  const annualCurrentSpending = currentSpending * 12
  const annualRecommendedSpending = bestCard.estimatedMonthlySpending * 12
  const annualSavings = annualCurrentSpending - annualRecommendedSpending

  return (
    <Card className={className}>
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          📈 연간 교통비 추이
        </h3>
        <p className="text-sm text-gray-600">
          현재 교통비와 추천 카드의 연간 지출 패턴을 비교해보세요.
        </p>
      </div>
      
      <div className="h-80 sm:h-96 mb-6">
        <Line 
          ref={chartRef}
          data={chartData} 
          options={options}
        />
      </div>

      {/* Annual summary */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-4">
        <h4 className="text-lg font-semibold text-gray-900 mb-3">연간 절약 효과</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">현재 연간 교통비</p>
            <p className="text-xl font-bold text-red-600">
              {annualCurrentSpending.toLocaleString()}원
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">추천 카드 연간 교통비</p>
            <p className="text-xl font-bold text-green-600">
              {annualRecommendedSpending.toLocaleString()}원
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">연간 절약 금액</p>
            <p className="text-xl font-bold text-blue-600">
              {annualSavings > 0 ? `${annualSavings.toLocaleString()}원` : '0원'}
            </p>
          </div>
        </div>
        
        {annualSavings > 0 && (
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-700">
              💡 <strong>{bestCard.name}</strong>으로 변경하면 
              연간 <strong className="text-blue-600">{annualSavings.toLocaleString()}원</strong>을 절약할 수 있어요!
            </p>
          </div>
        )}
      </div>
    </Card>
  )
}

export default MonthlySpendingChart