# 🎬 streamconnect

A real-time **peer-to-peer video calling** web app built with the MERN stack and WebRTC. Two users can join the same room using a room number and start a live video/audio call directly in the browser — no plugins needed.

---

## 🚀 Tech Stack

**Frontend**
- React 19 (Vite)
- React Router DOM v7
- Socket.IO Client
- React Player
- Tailwind CSS

**Backend**
- Node.js + Express 5
- Socket.IO
- Mongoose + MongoDB
- bcrypt
- JWT (jsonwebtoken)
- express-validator

**Real-time / Media**
- WebRTC (RTCPeerConnection)
- Socket.IO for signaling

---

## 📁 Project Structure

```
kidreel/
├── client/                  # React frontend (Vite)
│   └── src/
│       ├── screens/
│       │   ├── Lobby.jsx    # Join room form
│       │   └── Room.jsx     # Video call page
│       ├── context/
│       │   └── SocketProvider.jsx
│       ├── service/
│       │   └── peer.js      # WebRTC peer connection logic
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
└── server/                  # Node.js backend
    ├── config/
    │   └── db.js            # MongoDB connection
    ├── models/
    │   └── user.js          # User schema
    ├── routes/
    │   └── user.routes.js   # Register / Login routes
    └── server.js            # Socket.IO signaling server
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js >= 18
- MongoDB (local or Atlas)
- npm

---

### 1. Clone the repo

```bash
git clone https://github.com/your-username/kidreel.git
cd kidreel
```

---

### 2. Setup the Server

```bash
cd server
npm install
```

Create a `.env` file inside the `server/` folder:

```env
MONGO_URI=mongodb://localhost:27017/kidreel
JWT_SECRET=your_secret_key_here
PORT=8000
```

Start the server:

```bash
npm run dev
```

Server runs on **http://localhost:8000**

---

### 3. Setup the Client

```bash
cd client
npm install
npm run dev
```

Client runs on **http://localhost:5173**

---

## 🔄 How It Works

```
User A                    Socket.IO Server              User B
  |                             |                          |
  |-- room:join (room: "123") ->|                          |
  |<- room:join (confirmed) ----|                          |
  |                             |<-- room:join (room: "123")|
  |                             |--- user:joined (A's id) ->|
  |                             |                          |
  |-- user:call (offer) ------->|                          |
  |                             |--- incoming:call -------->|
  |                             |<-- call:accepted (ans) ---|
  |<- call:accepted ------------|                          |
  |                             |                          |
  |<======= WebRTC P2P stream starts ==================>  |
```

1. Both users open the app and enter the **same room number**
2. The server uses Socket.IO to handle **signaling** (offer/answer exchange)
3. Once signaling is done, the video stream flows **directly peer-to-peer** via WebRTC
4. Renegotiation is handled automatically when new tracks are added

---

## 🛠️ API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/user/register` | Register a new user |
| POST | `/user/login` | Login and get JWT token |

### Register

```json
POST /user/register
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

### Login

```json
POST /user/login
{
  "email": "john@example.com",
  "password": "secret123"
}
```

---

## 🔌 Socket Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `room:join` | Client → Server | Join a room with email + room number |
| `room:join` | Server → Client | Confirm room join |
| `user:joined` | Server → Client | Notify when another user joins |
| `user:call` | Client → Server | Send WebRTC offer to peer |
| `incoming:call` | Server → Client | Relay incoming call with offer |
| `call:accepted` | Client → Server | Send WebRTC answer |
| `call:accepted` | Server → Client | Relay accepted answer |
| `peer:nego:needed` | Client → Server | Renegotiation offer |
| `peer:nego:needed` | Server → Client | Relay renegotiation offer |
| `peer:nego:done` | Client → Server | Renegotiation answer |
| `peer:nego:final` | Server → Client | Relay final renegotiation answer |

---

## 📸 Screenshots

> Coming soon — feel free to add your own after running the app!

---

## 🐛 Known Issues / Limitations

- Currently supports **2 users per room** only
- No authentication check before joining a room (auth is separate from signaling)
- No mute/camera toggle UI yet (can be added as a feature)
- STUN servers used are public Google/Twilio servers — for production, use a TURN server for users behind strict NAT/firewalls

---

## 🙌 Contributing

Pull requests are welcome! If you find a bug or want to add a feature:

1. Fork the repo
2. Create a new branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "add: your feature"`
4. Push and open a PR

---


> Built with ❤️ using React, Node.js, Socket.IO, and WebRTC.
