import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import Chat from './pages/Chat'
import UserProfile from './pages/UserProfile'
import ListProfiles from './pages/ListProfiles'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
  
function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<ListProfiles />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
    </Router>
  )
}

export default App
