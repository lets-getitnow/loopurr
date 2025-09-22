import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import EmotionPage from './pages/EmotionPage'
import LoadingPage from './pages/LoadingPage'
import FinalPage from './pages/FinalPage'

function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/emotions" element={<EmotionPage />} />
            <Route path="/loading" element={<LoadingPage />} />
            <Route path="/final" element={<FinalPage />} />
        </Routes>
    )
}

export default App
