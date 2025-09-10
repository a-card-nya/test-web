interface SavingsDisplayProps {
  savingsAmount: number
  currentSpending: number
  className?: string
}

const SavingsDisplay = ({ 
  savingsAmount, 
  currentSpending, 
  className = '' 
}: SavingsDisplayProps) => {
  const savingsPercentage = currentSpending > 0 
    ? Math.round((savingsAmount / currentSpending) * 100) 
    : 0

  const annualSavings = savingsAmount * 12

  return (
    <div className={`bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white ${className}`}>
      <div className="text-center">
        <div className="flex items-center justify-center mb-2">
          <span className="text-3xl mr-2">💰</span>
          <h2 className="text-2xl font-bold">월 절약 금액</h2>
        </div>
        
        <div className="mb-4">
          <p className="text-4xl font-bold mb-1">
            {savingsAmount.toLocaleString()}원
          </p>
          {savingsPercentage > 0 && (
            <p className="text-green-100 text-lg">
              현재 대비 {savingsPercentage}% 절약
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
          <div className="bg-white bg-opacity-20 rounded-lg p-3">
            <p className="text-sm text-green-100 mb-1">연간 절약 예상액</p>
            <p className="text-xl font-semibold">
              {annualSavings.toLocaleString()}원
            </p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3">
            <p className="text-sm text-green-100 mb-1">현재 월 교통비</p>
            <p className="text-xl font-semibold">
              {currentSpending.toLocaleString()}원
            </p>
          </div>
        </div>

        <p className="text-sm text-green-100 mt-4">
          ✨ 추천 카드로 변경하면 이만큼 절약할 수 있어요!
        </p>
      </div>
    </div>
  )
}

export default SavingsDisplay