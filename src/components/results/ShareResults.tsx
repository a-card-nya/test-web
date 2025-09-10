import { useState } from 'react'
import { RecommendationResponse } from '../../types/recommendation'
import Card from '../common/Card'
import Button from '../common/Button'

interface ShareResultsProps {
  recommendation: RecommendationResponse
  className?: string
}

const ShareResults = ({ recommendation, className = '' }: ShareResultsProps) => {
  const [copied, setCopied] = useState(false)
  const [shareUrl, setShareUrl] = useState('')

  // Generate share URL
  const generateShareUrl = () => {
    const baseUrl = window.location.origin
    const url = `${baseUrl}/result/${recommendation.recommendationId}`
    setShareUrl(url)
    return url
  }

  // Copy to clipboard
  const copyToClipboard = async () => {
    try {
      const url = shareUrl || generateShareUrl()
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy to clipboard:', err)
      // Fallback for older browsers
      const textArea = document.createElement('textarea')
      textArea.value = shareUrl || generateShareUrl()
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // Generate share text
  const generateShareText = () => {
    const bestCard = recommendation.recommendedCards[0]
    const savingsAmount = bestCard?.savingsAmount || 0
    
    return `교통카드 추천 결과를 확인해보세요! 🚇\n\n` +
           `💰 월 절약 금액: ${savingsAmount.toLocaleString()}원\n` +
           `🎯 추천 카드: ${bestCard?.name || '없음'}\n` +
           `📍 지역: ${recommendation.region}\n\n` +
           `자세한 결과 보기: ${shareUrl || generateShareUrl()}`
  }

  // Share via Web Share API (mobile)
  const shareViaWebAPI = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: '교통카드 추천 결과',
          text: generateShareText(),
          url: shareUrl || generateShareUrl()
        })
      } catch (err) {
        console.error('Error sharing:', err)
      }
    }
  }

  // Share via social media
  const shareToSocial = (platform: 'twitter' | 'facebook' | 'kakao') => {
    const url = shareUrl || generateShareUrl()
    const text = encodeURIComponent(generateShareText())
    const encodedUrl = encodeURIComponent(url)
    
    let shareLink = ''
    
    switch (platform) {
      case 'twitter':
        shareLink = `https://twitter.com/intent/tweet?text=${text}&url=${encodedUrl}`
        break
      case 'facebook':
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
        break
      case 'kakao':
        // KakaoTalk sharing would require KakaoTalk SDK
        // For now, just copy to clipboard
        copyToClipboard()
        return
    }
    
    if (shareLink) {
      window.open(shareLink, '_blank', 'width=600,height=400')
    }
  }

  return (
    <Card className={className}>
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          📤 결과 공유하기
        </h3>
        <p className="text-sm text-gray-600">
          추천 결과를 친구들과 공유해보세요!
        </p>
      </div>

      {/* Share URL */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          공유 링크
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={shareUrl || generateShareUrl()}
            readOnly
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
            onClick={(e) => (e.target as HTMLInputElement).select()}
          />
          <Button
            variant={copied ? 'secondary' : 'primary'}
            size="sm"
            onClick={copyToClipboard}
            className="whitespace-nowrap"
          >
            {copied ? '복사됨!' : '복사'}
          </Button>
        </div>
      </div>

      {/* Share Buttons */}
      <div className="space-y-4">
        {/* Web Share API (Mobile) */}
        {navigator.share && (
          <Button
            variant="primary"
            fullWidth
            onClick={shareViaWebAPI}
            className="flex items-center justify-center"
          >
            <span className="mr-2">📱</span>
            공유하기
          </Button>
        )}

        {/* Social Media Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => shareToSocial('twitter')}
            className="flex items-center justify-center"
          >
            <span className="mr-2">🐦</span>
            트위터
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => shareToSocial('facebook')}
            className="flex items-center justify-center"
          >
            <span className="mr-2">📘</span>
            페이스북
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => shareToSocial('kakao')}
            className="flex items-center justify-center"
          >
            <span className="mr-2">💬</span>
            카카오톡
          </Button>
        </div>
      </div>

      {/* Share Preview */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="text-sm font-medium text-gray-900 mb-2">공유 미리보기</h4>
        <div className="text-sm text-gray-700 whitespace-pre-line">
          {generateShareText()}
        </div>
      </div>
    </Card>
  )
}

export default ShareResults