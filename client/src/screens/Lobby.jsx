import React, { useCallback, useState } from "react";
import { useSocket } from "../context/SocketProvider";
import { useEffect } from "react";
import { Socket } from "socket.io-client";
import { useNavigate } from "react-router-dom";

const LobbyScreen = () => {
  const [email, setEmail] = useState("");
  const [room, setRoom] = useState("");

   const socket = useSocket();

    const navigate = useNavigate();

  const handleSubmitForm = useCallback((e) => {
    e.preventDefault();
    socket.emit('room:join', { email, room });
    // Handle form submission logic here
  }, [email, room, socket]);
  
  const handleJoinRoom = useCallback((data) => {
     const { email, room } = data;
      navigate(`/room/${room}`);
  })

   useEffect(() => {
      Socket.on("roo:join", handleJoinRoom);
      return () => {
          Socket.off("room:join", handleJoinRoom);
      }
      });
   

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md">
        
        <h1 className="text-2xl font-bold text-white text-center mb-6">
          Lobby
        </h1>

        <form className="space-y-4" onSubmit={handleSubmitForm}>
          
          {/* Email */}
          <div>
            <label className="block text-gray-300 mb-1">
              Email ID
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Room */}
          <div>
            <label className="block text-gray-300 mb-1">
              Room Number
            </label>
            <input
              type="text"
              id="room"
              placeholder="Enter room number"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
          >
            Join Room
          </button>

        </form>
      </div>

    </div>
  );
};

export default LobbyScreen;