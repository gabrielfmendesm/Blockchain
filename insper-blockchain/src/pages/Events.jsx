import { useEffect, useState, useRef } from 'react';
import './Events.css';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dynamicOrbs, setDynamicOrbs] = useState([]);

  const generateDynamicOrbs = (eventCount) => {
    const baseOrbs = 4;
    const additionalOrbs = Math.max(0, Math.ceil((eventCount - 3) / 1) * 2);
    const totalOrbs = Math.min(baseOrbs + additionalOrbs, 10);

    const orbs = [];
    for (let i = 1; i <= totalOrbs; i++) {
      const isDynamic = i > baseOrbs;
      const dynamicIndex = i - baseOrbs;

      let position, size, animationDelay;

      if (isDynamic) {
        // Posiciona orbs dinâmicos apenas no meio da página (30% a 70% da altura)
        const middlePositions = [
          { left: `${15 + (dynamicIndex * 12)}%`, top: `${35 + (dynamicIndex * 8)}%` },
          { right: `${18 + (dynamicIndex * 14)}%`, top: `${42 + (dynamicIndex * 10)}%` },
          { left: `${25 + (dynamicIndex * 16)}%`, top: `${50 + (dynamicIndex * 6)}%` },
          { right: `${12 + (dynamicIndex * 18)}%`, top: `${58 + (dynamicIndex * 8)}%` },
          { left: `${35 + (dynamicIndex * 14)}%`, top: `${45 + (dynamicIndex * 12)}%` },
          { right: `${28 + (dynamicIndex * 16)}%`, top: `${52 + (dynamicIndex * 10)}%` },
        ];

        const sizes = [
          { width: '140px', height: '140px' },
          { width: '110px', height: '110px' },
          { width: '160px', height: '160px' },
          { width: '90px', height: '90px' },
          { width: '130px', height: '130px' },
          { width: '170px', height: '170px' },
        ];

        position = middlePositions[(dynamicIndex - 1) % middlePositions.length];
        size = sizes[(dynamicIndex - 1) % sizes.length];
        animationDelay = 0.5 + (dynamicIndex * 0.3);
      }

      orbs.push({
        id: i,
        isDynamic,
        position,
        size,
        animationDelay
      });
    }

    return orbs;
  };

  const fetchEvents = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/events');
      if (!response.ok) {
        throw new Error('Failed to fetch events');
      }
      const data = await response.json();
      setEvents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const decodeBase64Image = (base64String) => {
    if (!base64String) return '';
    if (base64String.startsWith('data:')) return base64String;
    return `data:image/jpeg;base64,${base64String}`;
  };

  useEffect(() => {
    fetchEvents();
  }, []);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const actionsRef = useRef(null);
  const eventsRef = useRef(null);

  useEffect(() => {
    const seqObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (entry.target === titleRef.current) {
          if (eventsRef.current) eventsRef.current.classList.add('animate');
          seqObserver.unobserve(titleRef.current);
        }
      });
    }, { threshold: 0.3 });

    if (titleRef.current) {
      const rect = titleRef.current.getBoundingClientRect();
      const inView = rect.top >= 0 && rect.top < window.innerHeight;
      if (inView) {
        if (eventsRef.current) eventsRef.current.classList.add('animate');
        return () => seqObserver.disconnect();
      }
      seqObserver.observe(titleRef.current);
    }
    return () => seqObserver.disconnect();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      if (eventsRef.current && !eventsRef.current.classList.contains('animate')) eventsRef.current.classList.add('animate');
    }, 500);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
  const GAP = 8;
    const adjustActionsGap = () => {
      const items = document.querySelectorAll('.event__item');
      items.forEach((it) => {
        const textEl = it.querySelector('.event__text');
        const subtitle = it.querySelector('.event__subtitle');
        const actions = it.querySelector('.event__actions--below');
        if (!textEl || !subtitle || !actions) return;

        const inner = it.querySelector('.event__text-inner');
  const innerStyle = inner && window.getComputedStyle(inner);
  if (innerStyle && innerStyle.position === 'absolute') {
          const parentRect = textEl.getBoundingClientRect();
          const subtitleRect = subtitle.getBoundingClientRect();
          const top = (subtitleRect.bottom - parentRect.top) + GAP;
          actions.style.position = 'absolute';
          actions.style.left = '0';
          actions.style.top = `${Math.max(0, Math.ceil(top))}px`;
          actions.style.width = '100%';
        } else {
          
          actions.style.position = '';
          actions.style.left = '';
          actions.style.top = '';
          actions.style.width = '';
        }
      });
    };
    
    
    adjustActionsGap();
    window.addEventListener('resize', adjustActionsGap);
    return () => window.removeEventListener('resize', adjustActionsGap);
  }, [events]);

  useEffect(() => {
    let io = null;
    let mo = null;
    let fallbackTimer = null;
    let animationEndListener = null;
  const actionsEl = actionsRef.current;

  const startObserving = () => {
      if (io) return;
      io = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 }
      );

      const items = document.querySelectorAll('.event__item');
      items.forEach((el) => io.observe(el));
    };

  const parseTime = (t) => {
      if (!t) return 0;
      const parts = t.split(',').map(s => s.trim());
      const values = parts.map((p) => {
        if (p.endsWith('ms')) return parseFloat(p);
        if (p.endsWith('s')) return parseFloat(p) * 1000;
        return parseFloat(p) || 0;
      });
      return Math.max(...values, 0);
    };

  const scheduleStartAfterActionAnimation = () => {
      if (!actionsEl) {
        startObserving();
        return;
      }

  const cs = window.getComputedStyle(actionsEl);
  const delaysMs = parseTime(cs.animationDelay);
  const startAfterMs = Math.max(0, delaysMs - 40) + 80;

      if (delaysMs > 10) {
        fallbackTimer = setTimeout(() => {
          startObserving();
        }, startAfterMs);

        const onAnimStart = () => {
          if (fallbackTimer) clearTimeout(fallbackTimer);
          startObserving();
          if (actionsEl) actionsEl.removeEventListener('animationstart', onAnimStart);
        };
        actionsEl.addEventListener('animationstart', onAnimStart);
      } else {
        startObserving();
      }
    };

    if (actionsEl && actionsEl.classList.contains('animate')) {
      scheduleStartAfterActionAnimation();
    } else {
      if (actionsEl) {
        mo = new MutationObserver((mutations) => {
          for (const m of mutations) {
            if (m.type === 'attributes' && actionsEl.classList.contains('animate')) {
              scheduleStartAfterActionAnimation();
              if (mo) mo.disconnect();
              break;
            }
          }
        });
        mo.observe(actionsEl, { attributes: true, attributeFilter: ['class'] });
      }
      fallbackTimer = setTimeout(() => startObserving(), 1200);
    }

    return () => {
      if (io) io.disconnect();
      if (mo) mo.disconnect();
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (animationEndListener && actionsEl) actionsEl.removeEventListener('animationend', animationEndListener);
    };
  }, [events]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formTitle, setFormTitle] = useState('');
  const [formSubtitle, setFormSubtitle] = useState('');
  const [formImageFile, setFormImageFile] = useState(null);
  const [formImagePreview, setFormImagePreview] = useState(null);

  useEffect(() => {
    const newDynamicOrbs = generateDynamicOrbs(events.length);
    setDynamicOrbs(newDynamicOrbs);
  }, [events.length]);

  const openCreateModal = () => {
    setEditingEvent(null);
    setFormTitle('');
    setFormSubtitle('');
    setFormImageFile(null);
    setFormImagePreview(null);
    setIsModalOpen(true);
  };

  const openEditModal = (event) => {
    setEditingEvent(event);
    setFormTitle(event.title || '');
    setFormSubtitle(event.subtitle || '');
    setFormImageFile(null);
    setFormImagePreview(decodeBase64Image(event.image));
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    setFormImageFile(file || null);
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setFormImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setFormImagePreview(null);
    }
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
  const fd = new FormData();
  fd.append('title', (formTitle || '').slice(0, 200));
  fd.append('subtitle', (formSubtitle || '').slice(0, 500));
      if (formImageFile) fd.append('image', formImageFile);

      const url = editingEvent ? `http://localhost:8000/api/events/${editingEvent.id}` : 'http://localhost:8000/api/events';
      const method = editingEvent ? 'PUT' : 'POST';

      const resp = await fetch(url, {
        method,
        body: fd,
      });
      if (!resp.ok) throw new Error('Erro ao salvar evento');
      await fetchEvents();
      closeModal();
    } catch (err) {
      console.error(err);
      alert('Não foi possível salvar o evento.');
    }
  };

  const handleDelete = async (event) => {
    if (!confirm(`Excluir o evento "${event.title}"? Esta ação é irreversível.`)) return;
    try {
      const resp = await fetch(`http://localhost:8000/api/events/${event.id}`, { method: 'DELETE' });
      if (!resp.ok) throw new Error('Erro ao excluir');
      await fetchEvents();
    } catch (err) {
      console.error(err);
      alert('Não foi possível excluir o evento.');
    }
  };


  

  if (loading) {
    return (
      <div className="events-wrapper">
        <div className="events-orbs" aria-hidden="true">
          <div className="events-orb events-orb--1" />
          <div className="events-orb events-orb--2" />
          <div className="events-orb events-orb--3" />
          <div className="events-orb events-orb--4" />
        </div>
        <div className="events">
          <h1 className="events__title">Eventos</h1>
          <p className="events__subtitle">Carregando eventos...</p>
        </div>
      </div>
    );
  }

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
          <h1 className="events__title">Eventos</h1>
          <p className="events__subtitle">Erro ao carregar eventos: {error}</p>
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
        {dynamicOrbs.slice(4).map((orb) => (
          <div
            key={`dynamic-orb-${orb.id}`}
            className={`events-orb events-orb--dynamic-${orb.id}`}
            style={{
              width: orb.size?.width || '120px',
              height: orb.size?.height || '120px',
              left: orb.position?.left,
              right: orb.position?.right,
              top: orb.position?.top,
              bottom: orb.position?.bottom,
              animationDelay: `${orb.animationDelay || 0}s`,
              transition: 'opacity 0.5s ease-in-out'
            }}
          />
        ))}
      </div>
  <div ref={eventsRef} className="events">
  <h1 ref={titleRef} className="events__title">Eventos</h1>
  <p ref={subtitleRef} className="events__subtitle">Confira nossos eventos e atividades</p>
        <div className="events__container">
          <div ref={actionsRef} className="events__actions">
            <div className="events__actions-inner">
              <button className="btn-create" onClick={openCreateModal}>+ Novo evento</button>
            </div>
          </div>
          <div className="events__list">
            {events.map((event, index) => (
              <div
                  key={event.id || index}
                  className="event__item"
          style={{
            animationDelay: `${(index * 0.06).toFixed(2)}s`,
                    '--delay-title': `${(0.05 + index * 0.06).toFixed(2)}s`,
                    '--delay-subtitle': `${(0.18 + index * 0.06).toFixed(2)}s`,
                    '--delay-action': `${(0.32 + index * 0.06).toFixed(2)}s`,
                    '--delay-image': `${(0.42 + index * 0.06).toFixed(2)}s`,
                  }}
                >
                <div className="event__content">
                  <div className="event__text">
                    <div className="event__text-inner">
                      <h2 className="event__title">{event.title}</h2>
                      <p className="event__subtitle">{event.subtitle}</p>
                    </div>
                    
                    <div className="event__actions event__actions--below" aria-hidden="false">
                      <button className="event__action-btn event__action-btn--edit" onClick={() => openEditModal(event)} aria-label="Editar evento">Editar</button>
                      <button className="event__action-btn event__action-btn--delete" onClick={() => handleDelete(event)} aria-label="Excluir evento">Remover</button>
                    </div>
                  </div>
                  <div className="event__image-container">
                    {event && event.image ? (
                      <img
                        src={decodeBase64Image(event.image)}
                        alt={event.title}
                        className="event__image"
                      />
                    ) : (
                      <div className="event__image-placeholder" aria-hidden="true">Sem imagem</div>
                    )}
                  </div>
                </div>
                
              </div>
            ))}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal">
            <div className="modal__header">
              <div className="modal__title">{editingEvent ? 'Editar evento' : 'Criar novo evento'}</div>
              <button className="modal__close" onClick={closeModal} aria-label="Fechar">✕</button>
            </div>
            <form onSubmit={submitForm}>
              <div className="modal__body">
                <div>
                  <div className="form-field">
                    <label>Título</label>
                    <input
                      type="text"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value.slice(0, 200))}
                      required
                      maxLength={200}
                    />
                  </div>
                  <div className="form-field" style={{ marginTop: '1rem' }}>
                    <label>Subtítulo</label>
                    <textarea
                      value={formSubtitle}
                      onChange={(e) => setFormSubtitle(e.target.value.slice(0, 500))}
                      required
                      maxLength={500}
                    />
                  </div>
                  <div style={{ marginTop: '1rem' }}>
                    <label style={{ fontSize: '.9rem', color: '#6c757d' }}>Imagem (opcional)</label>
                    <div style={{ marginTop: '.5rem' }}>
                      <input type="file" accept="image/*" onChange={handleFileChange} />
                    </div>
                  </div>
                </div>
                <div>
                  {formImagePreview ? (
                    <img src={formImagePreview} alt="Preview" className="image-preview" />
                  ) : (
                    <div className="image-preview__placeholder">Preview da imagem</div>
                  )}
                </div>
              </div>
              <div className="modal__footer">
                <button type="button" className="btn btn--ghost" onClick={closeModal}>Cancelar</button>
                <button type="submit" className="btn btn--primary">{editingEvent ? 'Salvar alterações' : 'Criar evento'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
