import { createRoot } from 'react-dom/client'

function App() {
  return (
    <h1 className="text-3xl font-bold underline text-primary">
      Hello world!
    </h1>
  )
}

const root = createRoot(document.getElementById('app'))
root.render(<App/>)
