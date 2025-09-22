import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { motion } from 'framer-motion'
import { Button, TextField } from '@mui/material'

const Container = styled.div`
  min-height: 100vh;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
`

const CatImage = styled.img`
  width: 200px;
  height: 200px;
  border-radius: 50%;
  margin-top: 20px;
`

const EmotionsContainer = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
`

const EmotionButton = styled(motion.button)`
  padding: 15px 30px;
  border: none;
  border-radius: 25px;
  background: ${props => props.color || '#4CAF50'};
  color: white;
  cursor: pointer;
  font-size: 1.1em;
`

const GeneratedContent = styled.div`
  max-width: 600px;
  margin: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`

const GeneratedText = styled.div`
  width: 100%;
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`

const GeneratedImage = styled.img`
  width: 100%;
  max-width: 512px;
  height: auto;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
`

const emotions = [
    { name: 'Happy', color: '#4CAF50' },
    { name: 'Sleepy', color: '#9C27B0' },
    { name: 'Playful', color: '#2196F3' }
]

function EmotionPage() {
    const navigate = useNavigate()
    const [selectedEmotion, setSelectedEmotion] = useState(null)
    const [generatedText, setGeneratedText] = useState('')
    const [generatedImage, setGeneratedImage] = useState('')
    const [isEditing, setIsEditing] = useState(false)
    const [editedText, setEditedText] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleEmotionSelect = async (emotion) => {
        setSelectedEmotion(emotion)
        setIsLoading(true)
        try {
            const response = await fetch('http://localhost:3001/api/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ emotion: emotion.name }),
            })
            const data = await response.json()
            if (data.text) {
                setGeneratedText(data.text)
                setEditedText(data.text)
            }
            if (data.generatedImage) {
                setGeneratedImage(data.generatedImage)
            }
        } catch (error) {
            console.error('Error generating content:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleNext = () => {
        if (selectedEmotion) {
            navigate('/loading')
        }
    }

    return (
        <Container>
            <CatImage src="/placeholder-cat.jpg" />

            <EmotionsContainer>
                {emotions.map((emotion) => (
                    <EmotionButton
                        key={emotion.name}
                        color={emotion.color}
                        onClick={() => handleEmotionSelect(emotion)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {emotion.name}
                    </EmotionButton>
                ))}
            </EmotionsContainer>

            {(generatedText || generatedImage) && (
                <GeneratedContent>
                    {generatedText && (
                        <GeneratedText>
                            {isEditing ? (
                                <TextField
                                    multiline
                                    fullWidth
                                    value={editedText}
                                    onChange={(e) => setEditedText(e.target.value)}
                                />
                            ) : (
                                <p>{editedText}</p>
                            )}
                            <Button onClick={() => setIsEditing(!isEditing)}>
                                {isEditing ? 'Save' : 'Edit'}
                            </Button>
                        </GeneratedText>
                    )}
                    {generatedImage && (
                        <GeneratedImage src={generatedImage} alt="Generated cat" />
                    )}
                </GeneratedContent>
            )}            <Button
                variant="contained"
                onClick={handleNext}
                disabled={!selectedEmotion}
            >
                Next
            </Button>
        </Container>
    )
}

export default EmotionPage
