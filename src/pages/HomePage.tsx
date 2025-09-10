import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../services/api";
import { usePopularCards } from "../hooks/useCardData";
import LoadingSpinner from "../components/common/LoadingSpinner";
import Button from "../components/common/Button";

const HomePage = () => {
  // Test API connection
  const {
    data: healthData,
    isLoading: healthLoading,
    error: healthError,
  } = useQuery({
    queryKey: ["health"],
    queryFn: () => apiClient.get("/health").then((res) => res.data),
    retry: false,
  });

  // Get popular cards for preview
  const { data: popularCards, isLoading: cardsLoading } = usePopularCards(3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              나에게 맞는
              <span className="text-blue-600 block sm:inline sm:ml-3">
                교통카드{" "}
              </span>
              찾기
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              교통 이용 패턴을 분석하여 가장 경제적이고 적합한 교통카드를
              추천해드립니다.
              <br className="hidden sm:block" />
              K-Pass, 기후동행카드, 카드사별 혜택카드를 비교해보세요.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/recommendation">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto text-lg px-8 py-4 shadow-lg hover:shadow-xl transition-shadow"
                >
                  🎯 추천받기 시작하기
                </Button>
              </Link>
              <Link to="/comparison">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto text-lg px-8 py-4"
                >
                  📊 카드 비교하기
                </Button>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-center">
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-600">15+</div>
                <div className="text-sm text-gray-600">지원 카드</div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">
                  평균 30%
                </div>
                <div className="text-sm text-gray-600">교통비 절약</div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 col-span-2 sm:col-span-1">
                <div className="text-2xl font-bold text-purple-600">17개</div>
                <div className="text-sm text-gray-600">지원 지역</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              왜 우리 서비스를 선택해야 할까요?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              복잡한 교통카드 혜택을 쉽게 비교하고, 개인 맞춤형 추천을
              받아보세요.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card text-center hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-6">🎯</div>
              <h3 className="text-xl font-semibold mb-3">맞춤형 추천</h3>
              <p className="text-gray-600 leading-relaxed">
                개인의 교통 이용 패턴, 연령대, 지역을 분석하여 가장 적합한
                카드를 추천합니다.
              </p>
            </div>

            <div className="card text-center hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-6">💰</div>
              <h3 className="text-xl font-semibold mb-3">비용 절약</h3>
              <p className="text-gray-600 leading-relaxed">
                월간 교통비를 정확히 계산하고 다른 사용자와 비교하여 최적의 절약
                방안을 제시합니다.
              </p>
            </div>

            <div className="card text-center hover:shadow-lg transition-shadow sm:col-span-2 lg:col-span-1">
              <div className="text-5xl mb-6">📱</div>
              <h3 className="text-xl font-semibold mb-3">모바일 최적화</h3>
              <p className="text-gray-600 leading-relaxed">
                언제 어디서나 편리하게 이용할 수 있는 모바일 친화적 반응형
                서비스입니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Cards Preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              인기 교통카드
            </h2>
            <p className="text-gray-600">
              많은 사용자들이 선택한 인기 교통카드를 미리 확인해보세요.
            </p>
          </div>

          {cardsLoading ? (
            <div className="flex justify-center">
              <LoadingSpinner message="인기 카드 정보를 불러오는 중..." />
            </div>
          ) : popularCards && popularCards.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {popularCards.map((card) => (
                <div
                  key={card.id}
                  className="card hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg text-gray-900">
                      {card.name}
                    </h3>
                    <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {card.category === "KPASS"
                        ? "K-Pass"
                        : card.category === "CLIMATE"
                        ? "기후동행카드"
                        : "혜택카드"}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{card.company}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">
                      연회비:{" "}
                      {card.annualFee === 0
                        ? "무료"
                        : `${card.annualFee.toLocaleString()}원`}
                    </span>
                    <span className="text-blue-600 font-medium">
                      {card.region}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 py-8">
              인기 카드 정보를 불러올 수 없습니다.
            </div>
          )}

          <div className="text-center">
            <Link to="/comparison">
              <Button variant="outline" size="lg">
                모든 카드 비교하기 →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">이용 방법</h2>
            <p className="text-gray-600">
              간단한 3단계로 나에게 맞는 교통카드를 찾아보세요.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">정보 입력</h3>
              <p className="text-gray-600">
                지역, 연령대, 교통 이용 패턴 등 간단한 정보를 입력해주세요.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">분석 및 계산</h3>
              <p className="text-gray-600">
                입력하신 정보를 바탕으로 최적의 교통카드를 분석합니다.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">추천 결과</h3>
              <p className="text-gray-600">
                맞춤형 추천 결과와 예상 절약 금액을 확인하고 카드를 신청하세요.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/recommendation">
              <Button variant="primary" size="lg" className="shadow-lg">
                지금 시작하기 🚀
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Service Status */}
      {(healthLoading || healthError) && (
        <section className="py-8 bg-gray-50">
          <div className="max-w-md mx-auto px-4">
            <div className="card">
              <h3 className="text-lg font-semibold mb-4 text-center">
                서비스 상태
              </h3>
              {healthLoading ? (
                <LoadingSpinner message="서버 연결 확인 중..." />
              ) : healthError ? (
                <div className="text-center text-red-600">
                  <div className="text-2xl mb-2">❌</div>
                  <p>서버 연결에 실패했습니다</p>
                  <p className="text-sm text-gray-500 mt-1">
                    잠시 후 다시 시도해주세요.
                  </p>
                </div>
              ) : (
                <div className="text-center text-green-600">
                  <div className="text-2xl mb-2">✅</div>
                  <p>서버가 정상적으로 작동 중입니다</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {healthData &&
                    typeof healthData === "object" &&
                    "message" in healthData
                      ? String(healthData.message)
                      : "서비스가 정상 작동 중입니다"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
