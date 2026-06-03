'use client';

import { useEffect, useState } from 'react';

interface Ticket {
  id: string;
  title: string;
  description: string;
  requesterName: string;
  requesterEmail: string;
  status: string;
  priority: string;
  createdAt: string;
}

export default function Home() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:3001/tickets')
      .then(res => res.json())
      .then(data => {
        console.log('Respuesta:', data);
        if (Array.isArray(data)) {
          setTickets(data);
        } else {
          setTickets([]);
          setError('Formato de respuesta inesperado');
        }
      })
      .catch(err => {
        console.error('Error:', err);
        setError(err.message);
        setTickets([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const getPriorityClass = (priority: string) => {
    switch(priority) {
      case 'urgent': return 'badge badge-urgent';
      case 'high': return 'badge badge-high';
      case 'medium': return 'badge badge-medium';
      default: return 'badge badge-low';
    }
  };

  const getStatusClass = (status: string) => {
    switch(status) {
      case 'open': return 'badge badge-open';
      case 'in_progress': return 'badge badge-in_progress';
      case 'resolved': return 'badge badge-resolved';
      default: return 'badge badge-closed';
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '3rem' }}>
        Cargando tickets...
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '3rem', color: 'red' }}>
        Error: {error}
      </div>
    );
  }

  return (
    <div>
      <header className="header">
        <div className="container">
          <h1>📋 Mesa de Ayuda</h1>
          <p>Sistema de tickets de soporte</p>
        </div>
      </header>

      <main className="container">
        {tickets.length === 0 ? (
          <p style={{ textAlign: 'center', marginTop: '2rem' }}>No hay tickets disponibles</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Solicitante</th>
                <th>Prioridad</th>
                <th>Estado</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td><strong>{ticket.title}</strong></td>
                  <td>
                    {ticket.requesterName}<br />
                    <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{ticket.requesterEmail}</span>
                  </td>
                  <td><span className={getPriorityClass(ticket.priority)}>{ticket.priority}</span></td>
                  <td><span className={getStatusClass(ticket.status)}>{ticket.status.replace('_', ' ')}</span></td>
                  <td>{ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>
    </div>
  );
}