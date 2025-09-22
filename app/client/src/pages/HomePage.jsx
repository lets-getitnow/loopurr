import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { motion } from 'framer-motion'
import { Button } from '@mui/material'

const Container = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
`

const FloatingCat = styled(motion.img)`
  width: 150px;
  height: 150px;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
`

const UploadSection = styled.div`
  position: absolute;
  bottom: 50px;
  display: flex;
  gap: 20px;
`

function HomePage() {
    const navigate = useNavigate()
    const [catImage, setCatImage] = useState(null)
    const [catSound, setCatSound] = useState(null)
    const audioRef = useRef(null)

    useEffect(() => {
        // Create audio element only after component mounts
        audioRef.current = new Audio('/cat-meow.mp3')
    }, [])

    const handleCatClick = () => {
        if (audioRef.current) {
            audioRef.current.play().catch(error => {
                console.error('Error playing sound:', error)
            })
        }
    }

    const handleImageUpload = (event) => {
        const file = event.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                setCatImage(reader.result)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleSoundUpload = (event) => {
        const file = event.target.files[0]
        if (file) {
            setCatSound(file)
        }
    }

    const handleNext = () => {
        if (catImage && catSound) {
            // TODO: Upload files to server
            navigate('/emotions')
        }
    }

    return (
        <Container>
            <FloatingCat
                src={catImage || '/place-holder-cat.jpg'}
                onClick={handleCatClick}
                animate={{
                    y: [0, -20, 0],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            <UploadSection>
                <Button
                    variant="contained"
                    component="label"
                >
                    Upload Cat Image
                    <input
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={handleImageUpload}
                    />
                </Button>

                <Button
                    variant="contained"
                    component="label"
                >
                    Upload Cat Sound
                    <input
                        type="file"
                        hidden
                        accept="audio/*"
                        onChange={handleSoundUpload}
                    />
                </Button>

                <Button
                    variant="contained"
                    onClick={handleNext}
                    disabled={!catImage || !catSound}
                >
                    Next
                </Button>
            </UploadSection>
        </Container>
    )
}

export default HomePage
