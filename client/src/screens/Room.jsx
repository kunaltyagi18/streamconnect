import React, { useState, useEffect, useCallback } from 'react';
import ReactPlayer from 'react-player';
import peer from '../service/peer';
import { useSocket } from '../context/SocketProvider';

const RoomPage = () => {
  const socket = useSocket();
  const [remoteSocketId, setRemoteSocketId] = useState(null);
  const [myStream, setMyStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [isCallStarted, setIsCallStarted] = useState(false);

  // Someone joined our room
  const handleUserJoined = useCallback(({ email, id }) => {
    console.log(`${email} joined the room`);
    setRemoteSocketId(id);
  }, []);

  // We clicked "Call" — get our stream and send an offer
  const handleCallUser = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
      setMyStream(stream);
      const offer = await peer.getOffer();
      socket.emit('user:call', { to: remoteSocketId, offer });
      setIsCallStarted(true);
    } catch (err) {
      console.error('Error starting call:', err);
    }
  }, [remoteSocketId, socket]);

  // We received an incoming call
  const handleIncomingCall = useCallback(
    async ({ from, offer }) => {
      setRemoteSocketId(from);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
        setMyStream(stream);
        const ans = await peer.getAnswer(offer);
        socket.emit('call:accepted', { to: from, ans });
        setIsCallStarted(true);
      } catch (err) {
        console.error('Error answering call:', err);
      }
    },
    [socket]
  );

  // Send our stream tracks to the peer connection
  const sendStreams = useCallback(() => {
    if (!myStream) return;
    for (const track of myStream.getTracks()) {
      peer.peer.addTrack(track, myStream);
    }
  }, [myStream]);

  // Call was accepted by the other person
  const handleCallAccepted = useCallback(
    ({ ans }) => {
      peer.setLocalDescription(ans);
      console.log('Call accepted!');
      sendStreams();
    },
    [sendStreams]
  );

  // Negotiation needed (triggered by browser when tracks are added)
  const handleNegoNeeded = useCallback(async () => {
    const offer = await peer.getOffer();
    socket.emit('peer:nego:needed', { to: remoteSocketId, offer }); // fixed: was emitting handleNegoNeeded instead of offer
  }, [remoteSocketId, socket]);

  // Incoming negotiation from the other peer
  const handleNegoNeedIncoming = useCallback(
    async ({ from, offer }) => {
      const ans = await peer.getAnswer(offer);
      socket.emit('peer:nego:done', { to: from, ans });
    },
    [socket]
  );

  // Final step of negotiation
  const handleNegoNeedFinal = useCallback(async ({ ans }) => {
    await peer.setLocalDescription(ans);
  }, []);

  // Listen for negotiation events on the peer connection
  useEffect(() => {
    peer.peer.addEventListener('negotiationneeded', handleNegoNeeded);
    return () => {
      peer.peer.removeEventListener('negotiationneeded', handleNegoNeeded);
    };
  }, [handleNegoNeeded]);

  // Listen for remote tracks
  useEffect(() => {
    peer.peer.addEventListener('track', (event) => {
      const [stream] = event.streams; // fixed: was event.streams[0] assigned incorrectly
      console.log('Got remote track!');
      setRemoteStream(stream);
    });
  }, []);

  // Socket event listeners
  useEffect(() => {
    socket.on('user:joined', handleUserJoined);
    socket.on('incoming:call', handleIncomingCall); // fixed: was 'incoming:call' on server but client had wrong name
    socket.on('call:accepted', handleCallAccepted);
    socket.on('peer:nego:needed', handleNegoNeedIncoming);
    socket.on('peer:nego:final', handleNegoNeedFinal);

    return () => {
      socket.off('user:joined', handleUserJoined);
      socket.off('incoming:call', handleIncomingCall);
      socket.off('call:accepted', handleCallAccepted);
      socket.off('peer:nego:needed', handleNegoNeedIncoming);
      socket.off('peer:nego:final', handleNegoNeedFinal);
    };
  }, [socket, handleUserJoined, handleIncomingCall, handleCallAccepted, handleNegoNeedIncoming, handleNegoNeedFinal]);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">
          Kid<span className="text-blue-500">Reel</span>
        </h1>
        <span
          className={`text-sm px-3 py-1 rounded-full font-medium ${
            remoteSocketId
              ? 'bg-green-500/20 text-green-400'
              : 'bg-yellow-500/20 text-yellow-400'
          }`}
        >
          {remoteSocketId ? 'Connected' : 'Waiting for someone...'}
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 px-6 py-4">
        {remoteSocketId && !isCallStarted && (
          <button
            onClick={handleCallUser}
            className="bg-blue-600 hover:bg-blue-700 active:scale-95 px-5 py-2 rounded-lg text-sm font-medium transition-all"
          >
            📞 Start Call
          </button>
        )}
        {myStream && (
          <button
            onClick={sendStreams}
            className="bg-gray-700 hover:bg-gray-600 active:scale-95 px-5 py-2 rounded-lg text-sm font-medium transition-all"
          >
            📡 Send Stream
          </button>
        )}
      </div>

      {/* Video Grid */}
      <div className="px-6 pb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* My Stream */}
        {myStream && (
          <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">
            <div className="px-4 py-2 border-b border-gray-800 text-sm text-gray-400 font-medium">
              You
            </div>
            <ReactPlayer
              playing
              muted
              width="100%"
              height="auto"
              url={myStream}
              style={{ display: 'block' }}
            />
          </div>
        )}

        {/* Remote Stream */}
        {remoteStream && (
          <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">
            <div className="px-4 py-2 border-b border-gray-800 text-sm text-gray-400 font-medium">
              Remote
            </div>
            <ReactPlayer
              playing
              width="100%"
              height="auto"
              url={remoteStream}
              style={{ display: 'block' }}
            />
          </div>
        )}

        {/* Placeholder when no streams yet */}
        {!myStream && !remoteStream && (
          <div className="col-span-2 flex flex-col items-center justify-center py-24 text-gray-600">
            <div className="text-5xl mb-4">📹</div>
            <p className="text-lg font-medium">
              {remoteSocketId ? 'Click "Start Call" to begin' : 'Share the room number to invite someone'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RoomPage;