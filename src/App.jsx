import { AppRouter } from './app/router/AppRouter.jsx'
import { ToastProvider } from './app/providers/ToastProvider.jsx'

function App() {
  return <ToastProvider><AppRouter /></ToastProvider>
}

export default App
