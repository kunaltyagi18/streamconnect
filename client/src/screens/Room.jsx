import React, { useState } from 'react';
import ReactPlayer from 'react-player';
import peer from '../service/peer';
import { useSocket } from '../context/SocketProvider';
import { useEffect, useCallback } from 'react';

const RoomPage = () => {

    const socket = useSocket();
    const [remoteSocketId, setRemoteSocketId] = useState(null);
    const [myStream, setMyStream] = useState();
    const [remoteStream, setRemoteStream] = useState();

    const handleUserJoined = useCallback((email, id) => {
           console.log(`Email ${email} joined room`);
           setRemoteSocketId(id);
    }, []);

    const handleCallUser = useCallback(() => {
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: true,
            video: true,
        });
        const offer = await peer.getOffer();
        socket.emit("user:call", { to: remoteSocketId, offer})
        setMyStream(stream);
    }, [remoteSocketId, socket]);


     const handleIncomingCall = useCallback(((from, offer) => {
        async ({ from, offer}) => {
            setRemoteSocketId(from);
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: true,
                video: true,
            });
            setMyStream(stream);
            console.log(`Incoming Call`, from, offer);
        const ans = await this.peer.getAnswer(offer);
            socket.emit('call:accepted', { to: from, ans});
     },
      [socket]
     ));

   const sendStreams = useCallback(() => {
     for(const track of myStream.getTracks()) {
            peer.peer.addTrack(track, myStream);
        }
   },[myStream]);

      const handleCallAccepted = useCallback(({ from, ans}) => {
        peer.setLocalDescription(ans);
        console.log('Call Accepted!');
        sendStreams();
      }, [myStream]
    );

    const handleNegoNeeded = useCallback(async () => {
        const offer = await peer.getOffer();
        socket.emit("peer:nego:needed", handleNegoNeeded);
        
    }, [remoteSocketId, socket]);

     useEffect(() => {
        peer.peer.addEventListener('negotiationneeded', async () => {
            return ()=> {
                peer.peer.removeEventListener('negotiationneeded', handleNegoNeeded);            }
        }, [handleNegoNeeded]);
     
        const handleNegoNeedIncomming = useCallback(
            async ({ from, offer}) => {
            const ans = await peer.getAnswer(offer);
            socket.emit('peer:nego:final', { to: from, ans});
        },
        [socket]
    );

     const handleNegoNeedFinal = useCallback(async ({ans}) => {
         await peer.setLocalDescription(ans);
     }, []);

    useEffect(() => {
        peer.peer.addEventListener('track', async (event) => {
            const remoteStream = event.streams[0];
            console.log('GOT TRACKS!!');
            setRemoteStream(remoteStream[0]);
        });
    }, []);

    useEffect(() => {
        socket.on('user:joined', handleUserJoined);
        socket.on('incoming:call', handleCallUser);
        socket.on('call:accepted', handleCallAccepted);
        socket.on('peer:nego:needed', handleNegoNeedIncomming);
        socket.on('peer:nego:final', handleNegoNeedFinal);
        return () => {
            socket.off('user:joined', handleUserJoined);
            socket.off('incoming:call', handleCallUser);
            socket.off('call:accepted', handleCallAccepted);
            socket.off('peer:nego:needed', handleNegoNeedIncomming);
            socket.off('peer:nego:final', handleNegoNeedFinal);
        }
    }, [socket, handleUserJoined, handleIncomingCall])

     return (
        <div>
            <h1>Room Page</h1>
            <h4>{remoteSocketId ? "Connected" : "No one in room"}</h4>
            {remoteSocketId && <button onClick={handleCallUser}>Call</button>}
            {myStream && (
                <button onClick={sendStream}>
                    Send Stream
                </button>
            )}
            {remoteSocketId && (
                <button onClick={handlecallUser}>
                    CALL
                </button>
            )}
            {myStream && (
                <>
                <h1>My Stream</h1>
                myStream && <ReactPlayer
                playing
                muted
                height="100px" 
                width="200px" 
                url={myStream}
                />
                </>
            )}
            {remoteStream && (
                <>
                <h1>Remote Stream</h1>
                <ReactPlayer
                    playing
                    height="100px"
                    width="200px"
                    url={remoteStream}
                />
                </>
            )}
        </div>
     )
}


export default RoomPage;