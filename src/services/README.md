# API Client and Services

This directory contains the API client configuration and service layer for the Transport Card Recommendation application.

## Overview

The service layer provides a clean abstraction over HTTP API calls, with comprehensive error handling, request/response interceptors, and React Query integration.

## Architecture

```
services/
├── api.ts                 # Core API client configuration
├── cardService.ts         # Card-related API calls
├── recommendationService.ts # Recommendation-related API calls
├── index.ts              # Service exports
└── __tests__/            # Service tests
```

## Core Components

### API Client (`api.ts`)

The main API client is built on Axios with the following features:

- **Base Configuration**: Configurable base URL, timeout, and headers
- **Request Interceptors**: Automatic request logging and metadata tracking
- **Response Interceptors**: Response logging and error handling
- **Error Processing**: Comprehensive error handling with user-friendly messages
- **Request Wrapper**: Consistent error handling across all API calls

```typescript
import { apiClient, apiRequest } from './api'

// Direct API call
const response = await apiClient.get('/cards')

// Using the wrapper (recommended)
const cards = await apiRequest(() => apiClient.get('/cards'))
```

### Card Service (`cardService.ts`)

Handles all card-related API operations:

- `getAllCards(filter?)` - Get all cards with optional filtering
- `getCardById(id)` - Get a specific card by ID
- `getCardsByRegion(region)` - Get cards available in a specific region
- `getCardsByCategory(category)` - Get cards by category (K-Pass, Climate, etc.)
- `getMetaData()` - Get metadata for form options
- `searchCards(query)` - Search cards by name or company
- `getPopularCards(limit)` - Get most recommended cards

### Recommendation Service (`recommendationService.ts`)

Handles recommendation-related operations:

- `createRecommendation(request)` - Create a new recommendation
- `getRecommendation(id)` - Get recommendation by ID
- `getUserStatistics(region, ageGroup)` - Get user statistics for comparison
- `getRecentRecommendations(limit)` - Get recent recommendations
- `validateRecommendationRequest(request)` - Validate request before submission
- `getRecommendationStats()` - Get overall recommendation statistics

## React Query Integration

All services are designed to work seamlessly with React Query hooks:

```typescript
import { useCards, useRecommendation } from '../hooks'

// In your component
const { data: cards, isLoading, error } = useCards(filter)
const { mutate: createRecommendation } = useCreateRecommendation()
```

## Error Handling

The API client provides multiple layers of error handling:

### 1. HTTP Status Code Mapping

- `400` - Validation errors
- `401` - Authentication required
- `403` - Authorization denied
- `404` - Resource not found
- `409` - Data conflict
- `422` - Invalid data
- `429` - Rate limit exceeded
- `5xx` - Server errors

### 2. User-Friendly Messages

All errors are converted to Korean user-friendly messages:

```typescript
import { handleApiError } from './api'

try {
  await apiCall()
} catch (error) {
  const message = handleApiError(error)
  // message: "입력 정보를 확인해주세요." (for 400 errors)
}
```

### 3. Enhanced Error Processing

The `apiErrorHandler.ts` utility provides:

- Error type classification
- Retry logic determination
- Detailed error logging
- Context-aware error messages

## Configuration

### Environment Variables

- `VITE_API_BASE_URL` - API base URL (defaults to `/api/v1`)

### Request/Response Interceptors

- **Request**: Adds timestamps, logging, and authentication headers
- **Response**: Logs response times and handles errors globally

## Testing

All services include comprehensive unit tests:

```bash
npm test src/services
```

Tests cover:
- API client configuration
- Error handling scenarios
- Service method functionality
- Request/response processing

## Usage Examples

### Basic Card Fetching

```typescript
import { cardService } from './services'

// Get all cards
const cards = await cardService.getAllCards()

// Get cards with filter
const filteredCards = await cardService.getAllCards({
  category: [CardCategory.KPASS],
  region: [Region.SEOUL],
  maxAnnualFee: 50000
})
```

### Creating Recommendations

```typescript
import { recommendationService } from './services'

const request = {
  ageGroup: AgeGroup.AGE_19_34,
  region: Region.SEOUL,
  // ... other fields
}

const recommendation = await recommendationService.createRecommendation(request)
```

### With React Query

```typescript
import { useCards, useCreateRecommendation } from '../hooks'

function CardList() {
  const { data: cards, isLoading, error } = useCards()
  const { mutate: createRecommendation, isPending } = useCreateRecommendation()

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return (
    <div>
      {cards?.map(card => (
        <div key={card.id}>{card.name}</div>
      ))}
    </div>
  )
}
```

## Best Practices

1. **Always use the `apiRequest` wrapper** for consistent error handling
2. **Leverage React Query hooks** instead of calling services directly in components
3. **Handle loading and error states** in your UI components
4. **Use TypeScript types** for all API requests and responses
5. **Test your service calls** with proper mocking
6. **Log errors appropriately** for debugging and monitoring

## Performance Considerations

- **Caching**: React Query handles response caching automatically
- **Request Deduplication**: Multiple identical requests are automatically deduplicated
- **Background Refetching**: Data is kept fresh with configurable stale times
- **Error Retry**: Failed requests are retried with exponential backoff
- **Network Mode**: Requests only run when online

## Security

- **HTTPS Only**: All production requests use HTTPS
- **Request Validation**: Input validation on both client and server
- **Error Sanitization**: Sensitive information is not exposed in error messages
- **Rate Limiting**: Client-side rate limiting prevents abuse