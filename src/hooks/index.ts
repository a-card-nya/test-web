// Export all hooks for easy importing
export {
  useCards,
  useCard,
  useCardsByRegion,
  useCardsByCategory,
  useCardSearch,
  usePopularCards,
  cardQueryKeys
} from './useCardData'

export {
  useMetaData,
  useMetaDataSection,
  useAgeGroups,
  useRegions,
  useCardCompanies,
  useTransportTypes,
  usePaymentMethods,
  useCardForms,
  useSocialGroups,
  metaDataQueryKeys
} from './useMetaData'

export {
  useCreateRecommendation,
  useRecommendation,
  useUserStatistics,
  useRecentRecommendations,
  useValidateRecommendation,
  useRecommendationStats,
  recommendationQueryKeys
} from './useRecommendation'

export {
  useNetworkStatus,
  useNetworkStatusNotification
} from './useNetworkStatus'

export {
  useApiErrorHandler,
  useApiOperation
} from './useApiErrorHandler'

export {
  useRecommendationProgress
} from './useRecommendationProgress'

export {
  useFormValidation,
  validationRules
} from './useFormValidation'