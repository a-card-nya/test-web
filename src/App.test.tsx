import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import App from './App'

// Mock the API call to avoid network requests in tests
vi.mock('./services/api', () => ({
  apiClient: {
    get: vi.fn().mockResolvedValue({
      data: { status: 'UP', message: 'Test API is running' }
    })
  }
}))

const renderWithProviders = (component: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </QueryClientProvider>
  )
}

describe('App', () => {
  it('renders without crashing', () => {
    renderWithProviders(<App />)
    expect(screen.getByText('교통카드 추천')).toBeInTheDocument()
  })

  it('displays navigation links', () => {
    renderWithProviders(<App />)
    expect(screen.getByText('홈')).toBeInTheDocument()
    expect(screen.getByText('추천받기')).toBeInTheDocument()
    expect(screen.getByText('카드 비교')).toBeInTheDocument()
  })
})