import {Routes, Route} from 'react-router-dom'
import LobbyScreen from './screens/Lobby'
import RoomPage from './screens/Room'

const App = () => {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<LobbyScreen />} />
        <Route path="/room/room:id" element={<RoomPage />} />
      </Routes>
    </div>
  )
}

export default App