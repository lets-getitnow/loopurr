import styled from 'styled-components'
import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Container = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
`

const LoadingCat = styled(motion.div)`
  width: 100px;
  height: 100px;
  background: url('/cat-loading.png') no-repeat center center;
  background-size: contain;
`

function LoadingPage() {
    const navigate = useNavigate()

    useEffect(() => {
        // Simulate loading time
        const timer = setTimeout(() => {
            navigate('/final')
        }, 3000)

        return () => clearTimeout(timer)
    }, [navigate])

    return (
        <Container>
            <LoadingCat
                animate={{
                    rotate: 360,
                    scale: [1, 1.2, 1]
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
        </Container>
    )
}

export default LoadingPage
