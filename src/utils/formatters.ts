// Number formatting utilities
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('ko-KR').format(num)
}

// Text formatting utilities
export const getAgeGroupLabel = (ageGroup: string): string => {
  const labels: Record<string, string> = {
    'AGE_19_34': '19-34세',
    'AGE_35_39': '35-39세',
    'AGE_40_64': '40-64세',
    'AGE_65_PLUS': '65세 이상'
  }
  return labels[ageGroup] || ageGroup
}

export const getRegionLabel = (region: string): string => {
  const labels: Record<string, string> = {
    'SEOUL': '서울',
    'BUSAN': '부산',
    'DAEGU': '대구',
    'INCHEON': '인천',
    'GWANGJU': '광주',
    'DAEJEON': '대전',
    'ULSAN': '울산',
    'SEJONG': '세종',
    'GYEONGGI': '경기',
    'GANGWON': '강원',
    'CHUNGBUK': '충북',
    'CHUNGNAM': '충남',
    'JEONBUK': '전북',
    'JEONNAM': '전남',
    'GYEONGBUK': '경북',
    'GYEONGNAM': '경남',
    'JEJU': '제주'
  }
  return labels[region] || region
}

export const getTransportTypeLabel = (transportType: string): string => {
  const labels: Record<string, string> = {
    'SUBWAY': '지하철',
    'BUS': '버스',
    'BIKE': '따릉이',
    'AIRPORT_BUS': '공항버스'
  }
  return labels[transportType] || transportType
}

export const getCardCategoryLabel = (category: string): string => {
  const labels: Record<string, string> = {
    'KPASS': 'K-Pass',
    'CLIMATE': '기후동행카드',
    'CREDIT_BENEFIT': '카드사 혜택카드'
  }
  return labels[category] || category
}

export const getPaymentMethodLabel = (method: string): string => {
  const labels: Record<string, string> = {
    'PREPAID': '선불',
    'POSTPAID': '후불',
    'BOTH': '선불/후불'
  }
  return labels[method] || method
}

export const getCardFormLabel = (form: string): string => {
  const labels: Record<string, string> = {
    'PHYSICAL': '실물카드',
    'MOBILE': '모바일카드',
    'BOTH': '실물/모바일'
  }
  return labels[form] || form
}