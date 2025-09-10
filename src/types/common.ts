// Common types for the application

export interface ApiResponse<T> {
  data: T
  message?: string
  status: string
}

export interface ErrorResponse {
  error: string
  message: string
  status: number
}

// Enums
export enum AgeGroup {
  AGE_19_34 = 'AGE_19_34',
  AGE_35_39 = 'AGE_35_39', 
  AGE_40_64 = 'AGE_40_64',
  AGE_65_PLUS = 'AGE_65_PLUS'
}

export enum Region {
  SEOUL = 'SEOUL',
  BUSAN = 'BUSAN',
  DAEGU = 'DAEGU',
  INCHEON = 'INCHEON',
  GWANGJU = 'GWANGJU',
  DAEJEON = 'DAEJEON',
  ULSAN = 'ULSAN',
  SEJONG = 'SEJONG',
  GYEONGGI = 'GYEONGGI',
  GANGWON = 'GANGWON',
  CHUNGBUK = 'CHUNGBUK',
  CHUNGNAM = 'CHUNGNAM',
  JEONBUK = 'JEONBUK',
  JEONNAM = 'JEONNAM',
  GYEONGBUK = 'GYEONGBUK',
  GYEONGNAM = 'GYEONGNAM',
  JEJU = 'JEJU'
}

export enum CardCategory {
  KPASS = 'KPASS',
  CLIMATE = 'CLIMATE',
  CREDIT_BENEFIT = 'CREDIT_BENEFIT'
}

export enum TransportType {
  SUBWAY = 'SUBWAY',
  BUS = 'BUS',
  BIKE = 'BIKE',
  AIRPORT_BUS = 'AIRPORT_BUS'
}

export enum CardType {
  CREDIT = 'CREDIT',
  DEBIT = 'DEBIT',
  PREPAID = 'PREPAID'
}

export enum PaymentMethod {
  PREPAID = 'PREPAID',
  POSTPAID = 'POSTPAID',
  BOTH = 'BOTH'
}

export enum CardForm {
  PHYSICAL = 'PHYSICAL',
  MOBILE = 'MOBILE',
  BOTH = 'BOTH'
}

export enum SocialGroup {
  GENERAL = 'GENERAL',
  YOUTH = 'YOUTH',
  MULTI_CHILD = 'MULTI_CHILD',
  LOW_INCOME = 'LOW_INCOME'
}