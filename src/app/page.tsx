'use client'

import { useEffect, useRef, useState } from 'react'
import JobBoard from '../components/JobBoard'

interface RainDrop {
  x: number
  y: number
  speed: number
  length: number
  opacity: number
  width: number
}

interface Ring {
  x: number
  y: number
  radius: number
  opacity: number
  maxRadius: number
  thickness: number
}

interface Ripple {
  x: number
  y: number
  radius: number
  opacity: number
  maxRadius: number
}

export default function NeonRainAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const rainDrops = useRef<RainDrop[]>([])
  const rings = useRef<Ring[]>([])
  const ripples = useRef<Ripple[]>([])
  const [isClient, setIsClient] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUsername('')
    setPassword('')
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple validation - en un app real usarías autenticación real
    if (username.trim() && password.trim()) {
      setIsLoggedIn(true)
    }
  }

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient || isLoggedIn) return
    
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Initialize rain drops
    const initRainDrops = () => {
      rainDrops.current = []
      for (let i = 0; i < 60; i++) {
        rainDrops.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height - canvas.height,
          speed: Math.random() * 6 + 3,
          length: Math.random() * 25 + 15,
          opacity: Math.random() * 0.4 + 0.6,
          width: Math.random() * 1.5 + 0.5
        })
      }
    }

    initRainDrops()

    // Animation loop
    const animate = () => {
      // Create fade effect for trails
      ctx.fillStyle = 'rgba(0, 0, 0, 0.12)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Update and draw rain drops
      rainDrops.current.forEach((drop) => {
        drop.y += drop.speed

        // Create rings and ripples when drop hits bottom
        if (drop.y >= canvas.height - 15) {
          // Main ring
          rings.current.push({
            x: drop.x,
            y: canvas.height - 15,
            radius: 0,
            opacity: 1,
            maxRadius: Math.random() * 40 + 25,
            thickness: Math.random() * 2 + 1
          })
          
          // Secondary ripple
          ripples.current.push({
            x: drop.x,
            y: canvas.height - 15,
            radius: 0,
            opacity: 0.8,
            maxRadius: Math.random() * 60 + 35
          })
          
          // Reset drop to top
          drop.y = -drop.length - Math.random() * 100
          drop.x = Math.random() * canvas.width
        }

        // Draw rain drop with enhanced neon effect
        ctx.save()
        
        // Create gradient for the rain drop
        const gradient = ctx.createLinearGradient(drop.x, drop.y, drop.x, drop.y + drop.length)
        gradient.addColorStop(0, `rgba(0, 255, 255, ${drop.opacity * 0.3})`)
        gradient.addColorStop(0.5, `rgba(0, 255, 255, ${drop.opacity})`)
        gradient.addColorStop(1, `rgba(0, 255, 255, ${drop.opacity * 0.1})`)
        
        ctx.strokeStyle = gradient
        ctx.lineWidth = drop.width
        ctx.shadowBlur = 12
        ctx.shadowColor = '#00ffff'
        ctx.lineCap = 'round'
        
        ctx.beginPath()
        ctx.moveTo(drop.x, drop.y)
        ctx.lineTo(drop.x, drop.y + drop.length)
        ctx.stroke()
        ctx.restore()
      })

      // Update and draw rings
      rings.current.forEach((ring, index) => {
        ring.radius += 1.5
        ring.opacity -= 0.015

        if (ring.opacity <= 0 || ring.radius >= ring.maxRadius) {
          rings.current.splice(index, 1)
          return
        }

        // Draw ring with enhanced neon effect
        ctx.save()
        ctx.strokeStyle = `rgba(0, 255, 255, ${ring.opacity})`
        ctx.lineWidth = ring.thickness
        ctx.shadowBlur = 20
        ctx.shadowColor = '#00ffff'
        
        ctx.beginPath()
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2)
        ctx.stroke()
        
        // Inner glow
        ctx.shadowBlur = 8
        ctx.strokeStyle = `rgba(0, 255, 255, ${ring.opacity * 0.3})`
        ctx.lineWidth = ring.thickness * 0.5
        ctx.stroke()
        ctx.restore()
      })

      // Update and draw ripples
      ripples.current.forEach((ripple, index) => {
        ripple.radius += 2
        ripple.opacity -= 0.01

        if (ripple.opacity <= 0 || ripple.radius >= ripple.maxRadius) {
          ripples.current.splice(index, 1)
          return
        }

        // Draw ripple with subtle effect
        ctx.save()
        ctx.strokeStyle = `rgba(0, 255, 255, ${ripple.opacity * 0.3})`
        ctx.lineWidth = 0.5
        ctx.shadowBlur = 5
        ctx.shadowColor = '#00ffff'
        
        ctx.beginPath()
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isClient, isLoggedIn])

  // Si está logueado, mostrar el JobBoard
  if (isLoggedIn) {
    return <JobBoard onLogout={handleLogout} />
  }

  if (!isClient) {
    return (
      <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%',
        background: 'linear-gradient(180deg, #000011 0%, #000000 50%, #001122 100%)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          color: '#00ffff',
          fontSize: '2rem',
          fontFamily: 'monospace',
          textShadow: '0 0 20px #00ffff'
        }}>
          Loading...
        </div>
      </div>
    )
  }

  return (
    <div style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      width: '100%', 
      height: '100%',
      background: 'linear-gradient(180deg, #000011 0%, #000000 50%, #001122 100%)',
      overflow: 'hidden'
    }}>
      <canvas 
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%'
        }}
      />
      
      {/* Login Form */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        background: 'rgba(0, 0, 0, 0.8)',
        border: '2px solid #00ffff',
        borderRadius: '15px',
        padding: '40px',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 0 30px #00ffff, inset 0 0 30px rgba(0, 255, 255, 0.1)',
        zIndex: 10,
        minWidth: '350px',
        maxWidth: '90vw'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          <h1 
            suppressHydrationWarning={true}
            style={{
              color: '#00ffff',
              fontSize: '2.5rem',
              fontWeight: 'bold',
              textShadow: '0 0 20px #00ffff',
              fontFamily: 'monospace',
              marginBottom: '10px'
            }}
          >
            LOGIN
          </h1>
          <div style={{
            width: '100%',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #00ffff, transparent)',
            boxShadow: '0 0 10px #00ffff'
          }}></div>
        </div>

        <form 
          style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          onSubmit={handleLogin}
        >
          <div>
            <label 
              suppressHydrationWarning={true}
              style={{
                color: '#00ffff',
                fontSize: '1rem',
                fontFamily: 'monospace',
                display: 'block',
                marginBottom: '8px',
                textShadow: '0 0 5px #00ffff'
              }}
            >
              USERNAME
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 15px',
                background: 'rgba(0, 0, 0, 0.5)',
                border: '1px solid #00ffff',
                borderRadius: '8px',
                color: '#00ffff',
                fontSize: '1rem',
                fontFamily: 'monospace',
                outline: 'none',
                boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onFocus={(e) => {
                const target = e.target as HTMLInputElement;
                target.style.boxShadow = '0 0 20px #00ffff';
                target.style.borderColor = '#00ffff';
              }}
              onBlur={(e) => {
                const target = e.target as HTMLInputElement;
                target.style.boxShadow = '0 0 10px rgba(0, 255, 255, 0.3)';
              }}
            />
          </div>

          <div>
            <label 
              suppressHydrationWarning={true}
              style={{
                color: '#00ffff',
                fontSize: '1rem',
                fontFamily: 'monospace',
                display: 'block',
                marginBottom: '8px',
                textShadow: '0 0 5px #00ffff'
              }}
            >
              PASSWORD
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 15px',
                background: 'rgba(0, 0, 0, 0.5)',
                border: '1px solid #00ffff',
                borderRadius: '8px',
                color: '#00ffff',
                fontSize: '1rem',
                fontFamily: 'monospace',
                outline: 'none',
                boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onFocus={(e) => {
                const target = e.target as HTMLInputElement;
                target.style.boxShadow = '0 0 20px #00ffff';
                target.style.borderColor = '#00ffff';
              }}
              onBlur={(e) => {
                const target = e.target as HTMLInputElement;
                target.style.boxShadow = '0 0 10px rgba(0, 255, 255, 0.3)';
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: '15px',
              background: 'linear-gradient(45deg, rgba(0, 255, 255, 0.1), rgba(0, 255, 255, 0.2))',
              border: '2px solid #00ffff',
              borderRadius: '8px',
              color: '#00ffff',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              fontFamily: 'monospace',
              cursor: 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)',
              transition: 'all 0.3s ease',
              marginTop: '10px'
            }}
            onMouseEnter={(e) => {
              const target = e.target as HTMLButtonElement;
              target.style.background = 'linear-gradient(45deg, rgba(0, 255, 255, 0.2), rgba(0, 255, 255, 0.3))';
              target.style.boxShadow = '0 0 25px #00ffff';
              target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              const target = e.target as HTMLButtonElement;
              target.style.background = 'linear-gradient(45deg, rgba(0, 255, 255, 0.1), rgba(0, 255, 255, 0.2))';
              target.style.boxShadow = '0 0 15px rgba(0, 255, 255, 0.3)';
              target.style.transform = 'translateY(0)';
            }}
            onMouseDown={(e) => {
              const target = e.target as HTMLButtonElement;
              target.style.transform = 'translateY(1px)';
            }}
            onMouseUp={(e) => {
              const target = e.target as HTMLButtonElement;
              target.style.transform = 'translateY(-2px)';
            }}
          >
            Access System
          </button>

          <div style={{
            textAlign: 'center',
            marginTop: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}>
            <a href="#" style={{
              color: '#00aaaa',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontFamily: 'monospace',
              textShadow: '0 0 5px #00ffff',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              const target = e.target as HTMLAnchorElement;
              target.style.color = '#00ffff';
              target.style.textShadow = '0 0 10px #00ffff';
            }}
            onMouseLeave={(e) => {
              const target = e.target as HTMLAnchorElement;
              target.style.color = '#00aaaa';
              target.style.textShadow = '0 0 5px #00ffff';
            }}
            >
              Forgot Password?
            </a>
            <a href="#" style={{
              color: '#00aaaa',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontFamily: 'monospace',
              textShadow: '0 0 5px #00ffff',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              const target = e.target as HTMLAnchorElement;
              target.style.color = '#00ffff';
              target.style.textShadow = '0 0 10px #00ffff';
            }}
            onMouseLeave={(e) => {
              const target = e.target as HTMLAnchorElement;
              target.style.color = '#00aaaa';
              target.style.textShadow = '0 0 5px #00ffff';
            }}
            >
              Create New Account
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}