import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider } from 'antd'
import App from './App'
import './index.css'

const root = createRoot(document.querySelector('#root'))

const antdCssVarKey = '__antd-css-var-key'

document.documentElement.classList.add(antdCssVarKey)

root.render(
  <StrictMode>
    <ConfigProvider theme={{ hashed: false, cssVar: { key: antdCssVarKey } }}>
      <App />
    </ConfigProvider>
  </StrictMode>,
)
