import { useState, useEffect, useCallback } from 'react';
import './Events.css';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    image: null
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleError = (error, context) => {
    setError(`${context}: ${error?.message || 'Erro desconhecido'}`);
  };

  const clearError = () => {
    setError(null);
  };

  const fetchEvents = useCallback(async () => {
    try {
      setError(null);
      const response = await fetch('http://localhost:8000/api/events');
      if (response.ok) {
        const data = await response.json();
        setEvents(Array.isArray(data) ? data : []);
      } else {
        setEvents([]);
        handleError(new Error(`HTTP ${response.status}`), 'fetchEvents');
      }
    } catch (error) {
      setEvents([]);
      handleError(error, 'fetchEvents');
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value || ''
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }));

      const reader = new FileReader();
      reader.onload = (event) => {
        setImagePreview(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const createEvent = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.subtitle.trim()) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    if (!formData.image && !editingEvent) {
      alert('Por favor, selecione uma imagem para o evento.');
      return;
    }

    setSubmitting(true);

    const formDataToSend = new FormData();
    formDataToSend.append('title', formData.title.trim());
    formDataToSend.append('subtitle', formData.subtitle.trim());
    if (formData.image) {
      formDataToSend.append('image', formData.image);
    }

    try {
      const response = await fetch('http://localhost:8000/api/events', {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        await fetchEvents();
        resetForm();
        setShowForm(false);
      } else {
        alert('Erro ao criar evento. Tente novamente.');
      }
    } catch {
      alert('Erro ao criar evento. Verifique sua conexão.');
    } finally {
      setSubmitting(false);
    }
  };

  const updateEvent = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.subtitle.trim()) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setSubmitting(true);

    const formDataToSend = new FormData();
    formDataToSend.append('title', formData.title.trim());
    formDataToSend.append('subtitle', formData.subtitle.trim());
    if (formData.image) {
      formDataToSend.append('image', formData.image);
    }

    try {
      const response = await fetch(`http://localhost:8000/api/events/${editingEvent.id}`, {
        method: 'PUT',
        body: formDataToSend
      });

      if (response.ok) {
        await fetchEvents();
        resetForm();
        setShowForm(false);
        setEditingEvent(null);
      } else {
        alert('Erro ao atualizar evento. Tente novamente.');
      }
    } catch {
      alert('Erro ao atualizar evento. Verifique sua conexão.');
    } finally {
      setSubmitting(false);
    }
  };

  const deleteEvent = async (eventId) => {
    if (window.confirm('Tem certeza que deseja deletar este evento?')) {
      try {
        const response = await fetch(`http://localhost:8000/api/events/${eventId}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          await fetchEvents();
        }
      } catch {
        // Error handled silently
      }
    }
  };

  const editEvent = (event) => {
    setEditingEvent(event);
    setFormData({
      title: event?.title || '',
      subtitle: event?.subtitle || '',
      image: null
    });

    if (event?.image) {
      const imageUrl = getImageUrl(event.image);
      setImagePreview(imageUrl);
    } else {
      setImagePreview(null);
    }
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      subtitle: '',
      image: null
    });
    setImagePreview(null);
    setEditingEvent(null);
  };

  const cancelForm = () => {
    resetForm();
    setShowForm(false);
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;

    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }

    if (imagePath.startsWith('data:image/')) {
      return imagePath;
    }

    const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;
    if (base64Regex.test(imagePath.replace(/\s/g, ''))) {
      let mimeType = 'image/jpeg';

      if (imagePath.startsWith('/9j/')) {
        mimeType = 'image/jpeg';
      } else if (imagePath.startsWith('iVBORw0KGgo')) {
        mimeType = 'image/png';
      } else if (imagePath.startsWith('R0lGOD')) {
        mimeType = 'image/gif';
      } else if (imagePath.startsWith('UklGR')) {
        mimeType = 'image/webp';
      }

      return `data:${mimeType};base64,${imagePath}`;
    }

    if (imagePath.startsWith('/')) {
      return `http://localhost:8000${imagePath}`;
    }

    return `http://localhost:8000/uploads/${imagePath}`;
  };

  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/200x200/f3f4f6/9ca3af?text=Imagem+indisponível';
    e.target.alt = 'Imagem não disponível';
  };

  if (error) {
    return (
      <div className="events-wrapper">
        <div className="events-orbs" aria-hidden="true">
          <div className="events-orb events-orb--1" />
          <div className="events-orb events-orb--2" />
          <div className="events-orb events-orb--3" />
          <div className="events-orb events-orb--4" />
        </div>
        <div className="events">
          <div className="events__header">
            <h1 className="events__title">Erro</h1>
            <p className="events__subtitle">Ocorreu um erro ao carregar a página</p>
          </div>
          <div className="error-message" style={{
            textAlign: 'center',
            padding: '2rem',
            background: '#fff5f5',
            border: '1px solid #feb2b2',
            borderRadius: '8px',
            margin: '2rem 0'
          }}>
            <p style={{ color: '#c53030', marginBottom: '1rem' }}>
              {error}
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button
                className="btn-primary"
                onClick={() => {
                  clearError();
                  fetchEvents();
                }}
              >
                Tentar Novamente
              </button>
              <button
                className="btn-secondary"
                onClick={() => window.location.reload()}
              >
                Recarregar Página
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="events-wrapper">
      <div className="events-orbs" aria-hidden="true">
        <div className="events-orb events-orb--1" />
        <div className="events-orb events-orb--2" />
        <div className="events-orb events-orb--3" />
        <div className="events-orb events-orb--4" />
      </div>
      <div className="events">
        <div className="events__header">
          <h1 className="events__title">Eventos</h1>
          <p className="events__subtitle">Fique por dentro dos nossos eventos e atividades</p>
          <button
            className="events__add-btn"
            onClick={() => setShowForm(true)}
          >
            + Novo Evento
          </button>
        </div>

        {showForm && (
          <div className="events__form-overlay">
            <div className="events__form-container">
              <h2 className="events__form-title">
                {editingEvent ? 'Editar Evento' : 'Novo Evento'}
              </h2>
              <form onSubmit={editingEvent ? updateEvent : createEvent} className="events__form">
                <div className="form-group">
                  <label htmlFor="title">Título</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subtitle">Subtítulo</label>
                  <textarea
                    id="subtitle"
                    name="subtitle"
                    value={formData.subtitle}
                    onChange={handleInputChange}
                    required
                    rows="3"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="image">Imagem</label>
                  <input
                    type="file"
                    id="image"
                    name="image"
                    accept="image/*"
                    onChange={handleImageChange}
                    required={!editingEvent}
                  />
                  {imagePreview && (
                    <div className="image-preview">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        onError={handleImageError}
                      />
                    </div>
                  )}
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-primary" disabled={submitting}>
                    {submitting ? 'Salvando...' : (editingEvent ? 'Atualizar' : 'Criar')}
                  </button>
                  <button type="button" className="btn-secondary" onClick={cancelForm} disabled={submitting}>
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="events__grid">
          {events.map((event) => (
            <div key={event?.id || `event-${Math.random()}`} className="event-card">
              <div className="event-card__content">
                <h3 className="event-card__title">{event?.title || 'Título não disponível'}</h3>
                <p className="event-card__subtitle">{event?.subtitle || 'Descrição não disponível'}</p>
                <div className="event-card__actions">
                  <button
                    className="btn-edit"
                    onClick={() => editEvent(event)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => deleteEvent(event?.id)}
                  >
                    Deletar
                  </button>
                </div>
              </div>
              <div className="event-card__image">
                <img
                  src={getImageUrl(event?.image)}
                  alt={event?.title || 'Evento'}
                  onError={handleImageError}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;
