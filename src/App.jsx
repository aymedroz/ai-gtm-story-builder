import { useCallback, useMemo, useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import Controls from './components/Controls.jsx'
import Results from './components/Results.jsx'
import { dropdownOptions, getStoryBundle } from './data/content.js'

function initialSelections() {
  return {
    audience: dropdownOptions.audience[0],
    productType: dropdownOptions.productType[0],
    businessGoal: dropdownOptions.businessGoal[0],
    tone: dropdownOptions.tone[0],
  }
}

export default function App() {
  const [selections, setSelections] = useState(initialSelections)
  const [bundle, setBundle] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const onChange = useCallback((key, value) => {
    setSelections((prev) => ({ ...prev, [key]: value }))
  }, [])

  const onGenerate = useCallback(() => {
    setIsLoading(true)
  
    setTimeout(() => {
      setBundle(getStoryBundle(selections))
      setIsLoading(false)
    }, 500)
  }, [selections])
  
  const onReset = useCallback(() => {
    setSelections(initialSelections())
    setBundle(null)
    setIsLoading(false)
  }, [])

  const options = useMemo(() => dropdownOptions, [])

  return (
    <div className="app">
      <Header />
      <Controls
  values={selections}
  options={options}
  onChange={onChange}
  onGenerate={onGenerate}
  onReset={onReset}
/>
  <Results bundle={bundle} isLoading={isLoading} />
      <footer className="site-footer">
        <p>AI GTM Story Builder · front-end only · interview portfolio piece</p>
      </footer>
    </div>
  )
}
