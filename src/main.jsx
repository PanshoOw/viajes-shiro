import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { ApolloProvider } from '@apollo/client/react'
import { apolloClient } from './graphql/apolloClient.js'
import './index.css'
import App from './App.jsx'

const { worker } = await import('./mocks/browser.js')

await worker.start({
  serviceWorker: {
    url: `${import.meta.env.BASE_URL}mockServiceWorker.js`
  },
  onUnhandledFrame: 'bypass'
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ApolloProvider client={apolloClient}>
      <HashRouter>
        <App />
      </HashRouter>
    </ApolloProvider>
  </StrictMode>
)