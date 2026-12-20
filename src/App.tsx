import Header from './components/Header'
import Hero from './components/Hero'
import Contact from './components/Contact'
import { About, Industries, AI, Services, Approach, Why, Footer } from './components/Sections'

export default function App() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-brand focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main><Hero /><About /><Industries /><AI /><Services /><Approach /><Why /><Contact /></main>
      <Footer />
    </>
  )
}
