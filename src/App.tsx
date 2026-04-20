import { StockProvider } from './hooks/useStocks'
import { Dashboard } from './pages/Dashboard'

function App() {
  return (
    <StockProvider>
      <Dashboard />
    </StockProvider>
  )
}

export default App
