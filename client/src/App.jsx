import { Routes, Route } from 'react-router-dom';
import LobbyScreen from './screens/Lobby';
import RoomPage from './screens/Room';

const App = () => {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<LobbyScreen />} />
        {/* fixed: route was '/room/room:id' — should just be '/room/:id' */}
        <Route path="/room/:id" element={<RoomPage />} />
      </Routes>
    </div>
  );
};

export default App;