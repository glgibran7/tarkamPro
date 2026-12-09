import { AppRouter } from './app/router/AppRouter.jsx'
import { AuthProvider } from './app/providers/AuthProvider.jsx'
import { ToastProvider } from './app/providers/ToastProvider.jsx'

function App() {
  return <AuthProvider><ToastProvider><AppRouter /></ToastProvider></AuthProvider>
}

export default App
