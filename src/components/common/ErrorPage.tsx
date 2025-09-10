import { useNavigate } from "react-router-dom";
import { ApiErrorType } from "../../utils/apiErrorHandler";

interface ErrorPageProps {
  title?: string;
  message?: string;
  errorType?: ApiErrorType;
  statusCode?: number;
  onRetry?: () => void;
  showHomeButton?: boolean;
  showBackButton?: boolean;
  className?: string;
}

const ErrorPage = ({
  title,
  message,
  errorType,
  statusCode,
  onRetry,
  showHomeButton = true,
  showBackButton = true,
  className = "",
}: ErrorPageProps) => {
  const navigate = useNavigate();

  const getErrorContent = () => {
    if (statusCode === 404 || errorType === ApiErrorType.NOT_FOUND_ERROR) {
      return {
        icon: "🔍",
        title: title || "페이지를 찾을 수 없습니다",
        message:
          message ||
          "요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.",
        suggestions: [
          "주소를 다시 확인해보세요",
          "홈페이지에서 다시 시작해보세요",
          "이전 페이지로 돌아가보세요",
        ],
      };
    }

    if (errorType === ApiErrorType.NETWORK_ERROR) {
      return {
        icon: "📡",
        title: title || "네트워크 연결 오류",
        message: message || "인터넷 연결을 확인하고 다시 시도해주세요.",
        suggestions: [
          "인터넷 연결 상태를 확인해보세요",
          "잠시 후 다시 시도해보세요",
          "Wi-Fi 또는 모바일 데이터를 확인해보세요",
        ],
      };
    }

    if (
      errorType === ApiErrorType.SERVER_ERROR ||
      (statusCode && statusCode >= 500)
    ) {
      return {
        icon: "🔧",
        title: title || "서버 오류",
        message:
          message ||
          "서버에 일시적인 문제가 발생했습니다. 잠시 후 다시 시도해주세요.",
        suggestions: [
          "잠시 후 다시 시도해보세요",
          "문제가 계속되면 고객센터로 문의해주세요",
          "페이지를 새로고침해보세요",
        ],
      };
    }

    if (errorType === ApiErrorType.VALIDATION_ERROR) {
      return {
        icon: "⚠️",
        title: title || "입력 오류",
        message: message || "입력하신 정보를 다시 확인해주세요.",
        suggestions: [
          "입력 정보를 다시 확인해보세요",
          "필수 항목이 모두 입력되었는지 확인해보세요",
          "올바른 형식으로 입력되었는지 확인해보세요",
        ],
      };
    }

    // Default error
    return {
      icon: "😵",
      title: title || "문제가 발생했습니다",
      message: message || "예상치 못한 오류가 발생했습니다. 다시 시도해주세요.",
      suggestions: [
        "페이지를 새로고침해보세요",
        "잠시 후 다시 시도해보세요",
        "문제가 계속되면 고객센터로 문의해주세요",
      ],
    };
  };

  const handleGoHome = () => {
    navigate("/");
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const errorContent = getErrorContent();

  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-gray-50 px-4 ${className}`}
    >
      <div className="max-w-lg mx-auto text-center">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Error Icon */}
          <div className="text-6xl mb-6">{errorContent.icon}</div>

          {/* Error Title */}
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {errorContent.title}
          </h1>

          {/* Error Message */}
          <p className="text-gray-600 mb-6">{errorContent.message}</p>

          {/* Error Code (for development) */}
          {import.meta.env.DEV && statusCode && (
            <div className="mb-6 p-3 bg-gray-100 rounded-lg">
              <p className="text-sm text-gray-500">Error Code: {statusCode}</p>
              {errorType && (
                <p className="text-xs text-gray-400 mt-1">Type: {errorType}</p>
              )}
            </div>
          )}

          {/* Suggestions */}
          <div className="mb-8">
            <h3 className="text-sm font-medium text-gray-900 mb-3">
              해결 방법:
            </h3>
            <ul className="text-sm text-gray-600 space-y-1">
              {errorContent.suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2 flex-shrink-0"></span>
                  {suggestion}
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {onRetry && (
              <button
                onClick={onRetry}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                다시 시도
              </button>
            )}

            {showHomeButton && (
              <button
                onClick={handleGoHome}
                className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
              >
                홈으로 가기
              </button>
            )}

            {showBackButton && (
              <button
                onClick={handleGoBack}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                이전 페이지
              </button>
            )}
          </div>

          {/* Contact Info */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              문제가 계속 발생하면{" "}
              <a
                href="mailto:support@example.com"
                className="text-blue-600 hover:text-blue-700 underline"
              >
                고객센터
              </a>
              로 문의해 주세요.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
