'use client'

import { useState } from 'react'

interface Job {
  id: number
  title: string
  company: string
  location: string
  salary: string
  type: string
  time: string
  workType: string
  isUrgent?: boolean
  isHighlighted?: boolean
  rating?: number
}

const mockJobs: Job[] = [
  {
    id: 1,
    title: "Promotor de ventas elite. Sueldo base + Comisiones. Hasta 15 000 mensual",
    company: "Importante empresa del sector",
    location: "Miguel Hidalgo, Ciudad de México DF",
    salary: "Hasta $15,000",
    type: "Contrato por tiempo indeterminado",
    time: "Hace 15 minutos",
    workType: "Presencial",
    isUrgent: true,
    isHighlighted: true
  },
  {
    id: 2,
    title: "Ejecutivo Telefónico / medio tiempo/pago semanal/estudiantes",
    company: "Centro de Atracción de Talento",
    location: "Coyoacán, Ciudad de México DF",
    salary: "Hasta $8,000",
    type: "Medio tiempo",
    time: "Hace 56 minutos",
    workType: "Presencial",
    isUrgent: true,
    isHighlighted: false,
    rating: 3.6
  },
  {
    id: 3,
    title: "Desarrollador Full Stack - React/Node.js",
    company: "Tech Solutions CDMX",
    location: "Polanco, Ciudad de México DF",
    salary: "$25,000 - $35,000",
    type: "Tiempo completo",
    time: "Hace 2 horas",
    workType: "Híbrido",
    isUrgent: false,
    isHighlighted: true
  },
  {
    id: 4,
    title: "Diseñador UX/UI Senior",
    company: "Creative Agency",
    location: "Roma Norte, Ciudad de México DF",
    salary: "$20,000 - $30,000",
    type: "Tiempo completo",
    time: "Hace 4 horas",
    workType: "Remoto",
    isUrgent: false,
    isHighlighted: false,
    rating: 4.2
  }
]

interface JobBoardProps {
  onLogout?: () => void
}

export default function JobBoard({ onLogout }: JobBoardProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [location, setLocation] = useState('Ciudad de México DF')
  const [jobs] = useState<Job[]>(mockJobs)
  const [selectedJob, setSelectedJob] = useState<Job | null>(jobs[0])

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      color: '#ffffff',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      {/* Header */}
      <header style={{
        background: '#1a1a1a',
        padding: '1rem 2rem',
        borderBottom: '1px solid #333',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2rem'
        }}>
          <h1 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#00ffff',
            textShadow: '0 0 10px #00ffff'
          }}>
            Computrabajo
          </h1>
          
          {/* Search Bar */}
          <div style={{
            display: 'flex',
            gap: '1rem',
            alignItems: 'center'
          }}>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="Cargo o categoría"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  background: '#2a2a2a',
                  border: '1px solid #444',
                  borderRadius: '8px',
                  padding: '0.75rem 1rem',
                  color: '#fff',
                  width: '250px',
                  outline: 'none'
                }}
              />
            </div>
            
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="Ciudad"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                style={{
                  background: '#2a2a2a',
                  border: '1px solid #444',
                  borderRadius: '8px',
                  padding: '0.75rem 1rem',
                  color: '#fff',
                  width: '200px',
                  outline: 'none'
                }}
              />
            </div>
            
            <button style={{
              background: '#0066cc',
              border: 'none',
              borderRadius: '8px',
              padding: '0.75rem 1.5rem',
              color: '#fff',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}>
              🔍
            </button>
          </div>
        </div>

        {/* User Profile */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{
            background: '#ff4444',
            borderRadius: '50%',
            width: '24px',
            height: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.8rem',
            fontWeight: 'bold'
          }}>
            14
          </div>
          <span>Notificaciones</span>
          <div style={{
            background: '#333',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1rem',
            fontWeight: 'bold'
          }}>
            A
          </div>
          <span>Andrés López Pi...</span>
          {onLogout && (
            <button
              onClick={onLogout}
              style={{
                background: '#ff4444',
                border: 'none',
                borderRadius: '6px',
                padding: '0.5rem 1rem',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              Salir
            </button>
          )}
        </div>
      </header>

      {/* Filters */}
      <div style={{
        background: '#1a1a1a',
        padding: '1rem 2rem',
        borderBottom: '1px solid #333',
        display: 'flex',
        gap: '1rem',
        overflowX: 'auto'
      }}>
        {['Ordenar', 'Fecha', 'Categoría', 'Lugar de trabajo', 'Experiencia', 'Salario', 'Jornada', 'Contrato', 'Discapacidad'].map((filter) => (
          <button
            key={filter}
            style={{
              background: '#2a2a2a',
              border: '1px solid #444',
              borderRadius: '6px',
              padding: '0.5rem 1rem',
              color: '#fff',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            {filter} ▼
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        height: 'calc(100vh - 140px)'
      }}>
        {/* Job List */}
        <div style={{
          background: '#111',
          overflowY: 'auto',
          padding: '1rem'
        }}>
          <div style={{
            background: '#1a1a1a',
            borderRadius: '8px',
            padding: '1rem',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
              29,589 Empleos en Ciudad de México DF
            </span>
          </div>

          {jobs.map((job) => (
            <div
              key={job.id}
              onClick={() => setSelectedJob(job)}
              style={{
                background: selectedJob?.id === job.id ? '#2a2a2a' : '#1a1a1a',
                border: `1px solid ${job.isHighlighted ? '#ff6b35' : '#333'}`,
                borderRadius: '8px',
                padding: '1rem',
                marginBottom: '1rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                marginBottom: '0.5rem'
              }}>
                <div style={{ flex: 1 }}>
                  {job.isUrgent && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.5rem'
                    }}>
                      <span style={{ color: '#ff4444', fontSize: '0.9rem' }}>
                        Se precisa Urgente
                      </span>
                      <span style={{ color: '#ff6b35', fontSize: '0.9rem' }}>
                        Empleo destacado
                      </span>
                    </div>
                  )}
                  
                  <h3 style={{
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    marginBottom: '0.5rem',
                    color: '#fff',
                    lineHeight: '1.4'
                  }}>
                    {job.title}
                  </h3>
                  
                  <p style={{
                    color: '#ccc',
                    fontSize: '0.9rem',
                    marginBottom: '0.25rem'
                  }}>
                    {job.company}
                  </p>
                  
                  <p style={{
                    color: '#aaa',
                    fontSize: '0.9rem',
                    marginBottom: '0.5rem'
                  }}>
                    {job.location}
                  </p>

                  {job.rating && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.5rem'
                    }}>
                      <span style={{ color: '#ffa500' }}>{job.rating}</span>
                      <span style={{ color: '#ffa500' }}>⭐</span>
                      <span style={{ color: '#aaa', fontSize: '0.8rem' }}>
                        {job.company}
                      </span>
                    </div>
                  )}
                  
                  <p style={{
                    color: '#aaa',
                    fontSize: '0.8rem'
                  }}>
                    {job.time}
                  </p>
                </div>
                
                <button style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#aaa',
                  cursor: 'pointer',
                  fontSize: '1.2rem'
                }}>
                  ⋮
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Job Details */}
        <div style={{
          background: '#0a0a0a',
          padding: '2rem',
          overflowY: 'auto'
        }}>
          {selectedJob && (
            <div>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                marginBottom: '1rem',
                color: '#fff',
                lineHeight: '1.4'
              }}>
                {selectedJob.title}
              </h2>
              
              <p style={{
                color: '#ccc',
                fontSize: '1rem',
                marginBottom: '0.5rem'
              }}>
                {selectedJob.company}
              </p>
              
              <p style={{
                color: '#aaa',
                fontSize: '1rem',
                marginBottom: '2rem'
              }}>
                {selectedJob.location}
              </p>

              <button style={{
                background: '#0066cc',
                border: 'none',
                borderRadius: '8px',
                padding: '1rem 2rem',
                color: '#fff',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1rem',
                marginBottom: '2rem'
              }}>
                Postularme
              </button>

              <div style={{
                display: 'flex',
                gap: '1rem',
                marginBottom: '2rem'
              }}>
                <button style={{
                  background: 'transparent',
                  border: '1px solid #444',
                  borderRadius: '8px',
                  padding: '0.5rem',
                  color: '#aaa',
                  cursor: 'pointer'
                }}>
                  ♡
                </button>
                <button style={{
                  background: 'transparent',
                  border: '1px solid #444',
                  borderRadius: '8px',
                  padding: '0.5rem',
                  color: '#aaa',
                  cursor: 'pointer'
                }}>
                  📤
                </button>
                <button style={{
                  background: 'transparent',
                  border: '1px solid #444',
                  borderRadius: '8px',
                  padding: '0.5rem',
                  color: '#aaa',
                  cursor: 'pointer'
                }}>
                  👁
                </button>
                <button style={{
                  background: 'transparent',
                  border: '1px solid #444',
                  borderRadius: '8px',
                  padding: '0.5rem',
                  color: '#aaa',
                  cursor: 'pointer'
                }}>
                  ⋮
                </button>
              </div>

              <div style={{
                borderBottom: '1px solid #333',
                paddingBottom: '1rem',
                marginBottom: '1rem'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.5rem'
                }}>
                  <span style={{ color: '#aaa' }}>📧</span>
                  <span>{selectedJob.type}</span>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.5rem'
                }}>
                  <span style={{ color: '#aaa' }}>⏰</span>
                  <span>Tiempo Completo</span>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <span style={{ color: '#aaa' }}>🏢</span>
                  <span>{selectedJob.workType}</span>
                </div>
              </div>

              <div>
                <p style={{
                  marginBottom: '1rem',
                  lineHeight: '1.6'
                }}>
                  ¡ÚNETE A NUESTRO EQUIPO! Estamos buscando asesores comerciales para trabajar a tiempo completo. Si tienes experiencia en ventas y te apasiona alcanzar tus metas, esta es tu oportunidad.
                </p>
                
                <h3 style={{
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  marginBottom: '0.5rem'
                }}>
                  Requisitos:
                </h3>
                
                <p style={{
                  lineHeight: '1.6'
                }}>
                  Experiencia en ventas, preferentemente en el área comercial.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}