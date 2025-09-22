import { useEffect, useRef } from 'react'
import styled from 'styled-components'

const Container = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
`

const VideoContainer = styled.div`
  width: 80%;
  max-width: 800px;
  aspect-ratio: 16/9;
  background: black;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
`

const Video = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
`

function FinalPage() {
    const videoRef = useRef(null)
    const audioRef = useRef(null)

    useEffect(() => {
        // Start playing both video and audio when components mount
        if (videoRef.current && audioRef.current) {
            videoRef.current.play()
            audioRef.current.play()
        }
    }, [])

    return (
        <Container>
            <VideoContainer>
                <Video ref={videoRef} loop muted>
                    <source src="/cat-video.mp4" type="video/mp4" />
                </Video>
            </VideoContainer>
            <audio ref={audioRef} loop>
                <source src="/cat-sound.mp3" type="audio/mpeg" />
            </audio>
        </Container>
    )
}

export default FinalPage
