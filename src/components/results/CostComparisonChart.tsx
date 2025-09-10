import { useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { RecommendedCard } from '../../types/recommendation'
import Card from '../common/Card'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface CostComparisonChartProps {
  recommendedCards: RecommendedCard[]
  currentSpending: number
  className?: string
}

const CostComparisonChart = ({ 
  recommendedCards, 
  currentSpending, 
  className = '' 
}: CostComparisonChartProps) => {
  const chartRef = useRef<ChartJS<'bar'>>(null)

  // Prepare chart data
  const chartData: ChartData<'bar'> = {
    labels: [
      '현재 교통비',
      ...recommendedCards.slice(0, 3).map(card => card.name)
    ],
    datasets: [
      {
        label: '월 교통비 (원)',
        data: [
          currentSpending,
          ...recommendedCards.slice(0, 3).map(card => card.estimatedMonthlySpending)
        ],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)', // Red for current spending
          'rgba(34, 197, 94, 0.8)',  // Green for best recommendation
          'rgba(59, 130, 246, 0.8)', // Blue for second
          'rgba(168, 85, 247, 0.8)'  // Purple for third
        ],
        borderColor: [
          'rgba(239, 68, 68, 1)',
          'rgba(34, 197, 94, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(168, 85, 247, 1)'
        ],
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      }
    ]
  }

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: true,
        text: '월간 교통비 비교',
        font: {
          size: 18,
          weight: 'bold'
        },
        color: '#1f2937'
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        borderColor: '#374151',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: function(context) {
            const value = context.parsed.y
            const savings = currentSpending - value
            let label = `${value.toLocaleString()}원`
            
            if (context.dataIndex > 0 && savings > 0) {
              label += ` (${savings.toLocaleString()}원 절약)`
            }
            
            return label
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
          },
          maxRotation: 45,
          minRotation: 0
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
    // Mobile-friendly touch interactions
    onHover: (event, activeElements) => {
      if (event.native?.target) {
        (event.native.target as HTMLElement).style.cursor = 
          activeElements.length > 0 ? 'pointer' : 'default'
      }
    },
    onClick: (event, activeElements) => {
      if (activeElements.length > 0) {
        const index = activeElements[0].index
        if (index > 0 && recommendedCards[index - 1]) {
          // Open card application link on mobile tap
          const card = recommendedCards[index - 1]
          if (card.link) {
            window.open(card.link, '_blank')
          }
        }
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

  if (recommendedCards.length === 0) {
    return (
      <Card className={className}>
        <div className="text-center py-8">
          <div className="text-4xl mb-4">📊</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            비교할 데이터가 없습니다
          </h3>
          <p className="text-gray-600">
            추천 카드가 없어 비용 비교 차트를 표시할 수 없습니다.
          </p>
        </div>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          💰 월간 교통비 비교
        </h3>
        <p className="text-sm text-gray-600">
          현재 교통비와 추천 카드들의 예상 교통비를 비교해보세요. 
          <span className="hidden sm:inline"> 차트를 클릭하면 해당 카드 신청 페이지로 이동합니다.</span>
        </p>
      </div>
      
      <div className="h-80 sm:h-96">
        <Bar 
          ref={chartRef}
          data={chartData} 
          options={options}
        />
      </div>

      {/* Mobile-friendly summary */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-red-50 rounded-lg p-3 text-center">
          <p className="text-sm text-red-600 font-medium">현재 교통비</p>
          <p className="text-lg font-bold text-red-700">
            {currentSpending.toLocaleString()}원
          </p>
        </div>
        
        {recommendedCards.slice(0, 2).map((card, index) => (
          <div 
            key={card.id}
            className={`rounded-lg p-3 text-center ${
              index === 0 
                ? 'bg-green-50' 
                : 'bg-blue-50'
            }`}
          >
            <p className={`text-sm font-medium ${
              index === 0 
                ? 'text-green-600' 
                : 'text-blue-600'
            }`}>
              {card.name}
            </p>
            <p className={`text-lg font-bold ${
              index === 0 
                ? 'text-green-700' 
                : 'text-blue-700'
            }`}>
              {card.estimatedMonthlySpending.toLocaleString()}원
            </p>
            {card.savingsAmount > 0 && (
              <p className={`text-xs ${
                index === 0 
                  ? 'text-green-600' 
                  : 'text-blue-600'
              }`}>
                {card.savingsAmount.toLocaleString()}원 절약
              </p>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}

export default CostComparisonChart