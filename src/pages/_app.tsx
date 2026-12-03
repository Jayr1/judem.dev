import '@/styles/globals.css'
import '@/styles/cue-split-panel.css'
import type { AppProps } from 'next/app'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${GeistSans.variable} ${GeistMono.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  )
}