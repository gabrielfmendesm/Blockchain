import { useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Contents.css';

const BASE_URL = 'http://localhost:8000/api';

const guessImageMime = (b64) => {
  if (!b64) return 'image/jpeg';
  const start = b64.slice(0, 10);
  if (start.startsWith('iVBORw0KG')) return 'image/png';
  if (start.startsWith('/9j/')) return 'image/jpeg';
  if (start.startsWith('UklGR')) return 'image/webp';
  return 'image/jpeg';
};

const decodeBase64Image = (base64String) => {
  if (!base64String) return '';
  if (base64String.startsWith('data:')) return base64String;
  const mime = guessImageMime(base64String);
  return `data:${mime};base64,${base64String}`;
};

const typeLabel = (t) => {
  switch (t) {
    case 'event':
      return 'Evento';
    case 'news':
      return 'Notícia';
    case 'material':
      return 'Material';
    default:
      return 'Conteúdo';
  }
};

const Contents = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState('all');
  const { isAdmin, token, authFetch } = useAuth();
  const [showCreate, setShowCreate] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [createType, setCreateType] = useState('event');
  const [formTitle, setFormTitle] = useState('');
  const [formSubtitle, setFormSubtitle] = useState('');
  const [formImageFile, setFormImageFile] = useState(null);
  const [formImagePreview, setFormImagePreview] = useState(null);
  const titleFieldRef = useRef(null);
  const subtitleFieldRef = useRef(null);
  const previewContainerRef = useRef(null);
  const leftColRef = useRef(null);

  
  const [animated, setAnimated] = useState(false);
  const [expandedKeys, setExpandedKeys] = useState(() => new Set());
  const [visibleKeys, setVisibleKeys] = useState(() => new Set());
  const prevSelectedRef = useRef(selected);

  const reload = async () => {
      setLoading(true);
      setError(null);
      try {
        const [eventsRes, newsRes, materialsRes] = await Promise.all([
          fetch(`${BASE_URL}/events`),
          fetch(`${BASE_URL}/news`),
          fetch(`${BASE_URL}/materials`),
        ]);

        if (!eventsRes.ok || !newsRes.ok || !materialsRes.ok) {
          throw new Error('Falha ao buscar conteúdos');
        }

        const [events, news, materials] = await Promise.all([
          eventsRes.json(),
          newsRes.json(),
          materialsRes.json(),
        ]);

        const normalize = (arr, type) =>
          (Array.isArray(arr) ? arr : []).map((it) => ({ ...it, __type: type }));

        const merged = [
          ...normalize(events, 'event'),
          ...normalize(news, 'news'),
          ...normalize(materials, 'material'),
        ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

        setItems(merged);
      } catch (e) {
        console.error(e);
        setError(e.message || 'Erro inesperado');
      } finally {
        setLoading(false);
      }
  };

  useEffect(() => {
    reload();
  }, []);

  const generateDynamicOrbs = (count) => {
    const maxDynamic = 6;
    const extra = Math.min(maxDynamic, Math.max(0, Math.ceil((count - 4) / 2)));
    const positions = [
      { left: '8vw', top: '55vh' },
      { right: '12vw', top: '65vh' },
      { left: '18vw', top: '75vh' },
      { right: '6vw', top: '82vh' },
      { left: '26vw', top: '88vh' },
      { right: '22vw', top: '92vh' },
    ];
    const sizes = [
      { w: 170, h: 170 },
      { w: 140, h: 140 },
      { w: 200, h: 200 },
      { w: 120, h: 120 },
      { w: 160, h: 160 },
      { w: 190, h: 190 },
    ];
    const list = [];
    for (let i = 0; i < extra; i++) {
      const pos = positions[i % positions.length];
      const sz = sizes[i % sizes.length];
      list.push({
        id: i + 1,
        style: {
          left: pos.left,
          right: pos.right,
          top: pos.top,
          width: `${sz.w}px`,
          height: `${sz.h}px`,
          animationDelay: `${0.4 + i * 0.15}s`,
        },
      });
    }
    return list;
  };

  const dynamicOrbs = useMemo(() => generateDynamicOrbs(items.length), [items.length]);

  useEffect(() => {
    const changed = prevSelectedRef.current !== selected;
    prevSelectedRef.current = selected;
    const hasAdminButton = !!(token || isAdmin);
    const uiReadyDelay = hasAdminButton ? 1100 : 900;
    const effectStart = performance.now();

    const cards = Array.from(document.querySelectorAll('.content__item'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const idx = Number(el.getAttribute('data-idx') || '0');
          const key = el.getAttribute('data-key') || String(idx);
          const elapsed = performance.now() - effectStart;
          let baseDelay;
          if (changed) {
            baseDelay = 120; // fast when switching filters
          } else if (elapsed < uiReadyDelay - 50) {
            // Before header/filters finish animating
            baseDelay = uiReadyDelay;
          } else {
            // Scrolling further down the page: reveal quickly
            baseDelay = 40;
          }
          const stagger = Math.min(idx * 50, 250);
          setTimeout(() => {
            el.classList.add('animate');
            setVisibleKeys((prev) => {
              const next = new Set(prev);
              next.add(key);
              return next;
            });
          }, baseDelay + stagger);
          io.unobserve(el);
        });
      },
      { threshold: 0.35, rootMargin: '0px 0px 0px 0px' }
    );

    cards.forEach((el, idx) => {
      el.classList.remove('animate');
      el.setAttribute('data-idx', String(idx));
      io.observe(el);
    });

    return () => io.disconnect();
  }, [items, selected, isAdmin, token]);

  useEffect(() => {
    setVisibleKeys(new Set());
  }, [selected]);

  useEffect(() => { setAnimated(true); }, []);


  const filtered = useMemo(() => {
    if (selected === 'all') return items;
    return items.filter((it) => it.__type === selected);
  }, [items, selected]);

  // initial header animation flag

  const limits = {
    event: 500,
    news: 1000,
    material: 800,
  };

  const typeToEndpoint = (t) => (t === 'news' ? 'news' : t === 'material' ? 'materials' : 'events');

  useEffect(() => {
    const max = limits[createType] || 500;
    if (formSubtitle.length > max) {
      setFormSubtitle((s) => s.slice(0, max));
    }
  }, [createType]);

  useEffect(() => {
    const updatePreview = () => {
      const t = titleFieldRef.current;
      const s = subtitleFieldRef.current;
      const p = previewContainerRef.current;
      const left = leftColRef.current;
      if (!t || !s || !p || !left) return;
      const tr = t.getBoundingClientRect();
      const sr = s.getBoundingClientRect();
      const lr = left.getBoundingClientRect();
      const height = Math.max(0, Math.round(sr.bottom - tr.top));
      const offsetTop = Math.max(0, Math.round(tr.top - lr.top));
      p.style.height = `${height}px`;
      p.style.minHeight = `${height}px`;
      p.style.maxHeight = `${height}px`;
      p.style.marginTop = `${offsetTop}px`;
    };
    updatePreview();
    window.addEventListener('resize', updatePreview);
    return () => window.removeEventListener('resize', updatePreview);
  }, [showCreate, formTitle, formSubtitle, createType]);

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

  const closeCreate = () => {
    setShowCreate(false);
    setFormTitle('');
    setFormSubtitle('');
    setFormImageFile(null);
    setFormImagePreview(null);
    setCreateType('event');
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setFormTitle(item.title || '');
    setFormSubtitle(item.subtitle || '');
    setFormImageFile(null);
    setFormImagePreview(decodeBase64Image(item.image));
    setShowCreate(true);
  };
  const closeEdit = () => { setEditingItem(null); closeCreate(); };

  const submitCreate = async (e) => {
    e.preventDefault();
    try {
      const currentType = editingItem ? editingItem.__type : createType;
      const endpoint = typeToEndpoint(currentType);
      const max = limits[currentType] || 500;

      const fd = new FormData();
      fd.append('title', (formTitle || '').slice(0, 200));
      fd.append('subtitle', (formSubtitle || '').slice(0, max));
      if (formImageFile) fd.append('image', formImageFile);

      const url = editingItem ? `${BASE_URL}/${endpoint}/${editingItem.id}` : `${BASE_URL}/${endpoint}`;
      const method = editingItem ? 'PUT' : 'POST';
      const resp = await authFetch(url, { method, body: fd });
      if (!resp.ok) throw new Error(editingItem ? 'Erro ao salvar alterações' : 'Erro ao criar conteúdo');
      await reload();
      editingItem ? closeEdit() : closeCreate();
    } catch (err) {
      console.error(err);
      alert(editingItem ? 'Não foi possível salvar as alterações.' : 'Não foi possível criar o conteúdo. Verifique os campos e a imagem.');
    }
  };

  const handleDelete = async (item) => {
    if (!confirm(`Excluir "${item.title}"? Esta ação é irreversível.`)) return;
    try {
      const endpoint = typeToEndpoint(item.__type);
      const resp = await authFetch(`${BASE_URL}/${endpoint}/${item.id}`, { method: 'DELETE' });
      if (!resp.ok) throw new Error('Erro ao excluir');
      await reload();
    } catch (err) {
      console.error(err);
      alert('Não foi possível excluir.');
    }
  };

  if (loading) {
    return (
      <div className="contents-wrapper">
        <div className="contents">
          <h1 className="contents__title">Conteúdos</h1>
          <p className="contents__subtitle">Carregando…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="contents-wrapper">
        <div className="contents">
          <h1 className="contents__title">Conteúdos</h1>
          <p className="contents__subtitle">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="contents-wrapper">
      <div className="contents-orbs" aria-hidden="true">
        <div className="contents-orb contents-orb--1" />
        <div className="contents-orb contents-orb--2" />
        <div className="contents-orb contents-orb--3" />
        <div className="contents-orb contents-orb--4" />
        {dynamicOrbs.map((orb) => (
          <div
            key={`dyn-orb-${orb.id}`}
            className={`contents-orb contents-orb--dynamic-${orb.id}`}
            style={orb.style}
          />
        ))}
      </div>
      <div className={`contents contents-page ${animated ? 'animate' : ''}`}>
        <h1 className="contents__title">Conteúdos</h1>
        <p className="contents__subtitle">Notícias, eventos e materiais</p>
        <div className="contents__container">
          <div className="contents__actions">
            <div className="contents__filters">
              <button type="button"
                className={`filter-chip ${selected === 'all' ? 'filter-chip--active' : ''}`}
                onClick={() => setSelected('all')}
              >Todos</button>
              <button type="button"
                className={`filter-chip ${selected === 'news' ? 'filter-chip--active' : ''}`}
                onClick={() => setSelected('news')}
              >Notícias</button>
              <button type="button"
                className={`filter-chip ${selected === 'event' ? 'filter-chip--active' : ''}`}
                onClick={() => setSelected('event')}
              >Eventos</button>
              <button type="button"
                className={`filter-chip ${selected === 'material' ? 'filter-chip--active' : ''}`}
                onClick={() => setSelected('material')}
              >Materiais</button>
            </div>
            {(isAdmin || token) && (
              <div className="contents__admin-add">
                <button className="btn-create" onClick={() => setShowCreate(true)}>+ Novo conteúdo</button>
              </div>
            )}
          </div>
          <div className="contents__list">
            {filtered.map((item, index) => {
              const key = item.id || `${item.__type}-${index}`;
              const isVisible = visibleKeys.has(key);
              return (
              <div
                key={key}
                className="content__item"
                style={{
                  animationDelay: `${(index * 0.06).toFixed(2)}s`,
                  '--delay-type': `${(0.02 + index * 0.06).toFixed(2)}s`,
                  '--delay-title': `${(0.05 + index * 0.06).toFixed(2)}s`,
                  '--delay-subtitle': `${(0.18 + index * 0.06).toFixed(2)}s`,
                  '--delay-readmore': `${(0.24 + index * 0.06).toFixed(2)}s`,
                  '--delay-action': `${(0.32 + index * 0.06).toFixed(2)}s`,
                  '--delay-image': `${(0.42 + index * 0.06).toFixed(2)}s`,
                }}
                data-idx={index}
                data-key={key}
              >
                <div className="content__content">
                  <div className="content__text">
                    <div className="content__text-inner">
                      <div className={`content__type content__type--${item.__type}`}>{typeLabel(item.__type)}</div>
                      {(() => {
                        const key = item.id || `${item.__type}-${index}`;
                        const isExpanded = expandedKeys.has(key);
                        const showMore = (item.title?.length || 0) > 90 || (item.subtitle?.length || 0) > 220;
                        return (
                          <>
                            <h2 className={`content__title ${isExpanded ? '' : 'clamp-title'}`}>{item.title}</h2>
                            <p className={`content__subtitle ${isExpanded ? '' : 'clamp-subtitle'}`}>{item.subtitle}</p>
                            {showMore && (
                              <button
                                type="button"
                                className="read-more"
                                onClick={() =>
                                  setExpandedKeys((prev) => {
                                    const next = new Set(prev);
                                    if (next.has(key)) next.delete(key); else next.add(key);
                                    return next;
                                  })
                                }
                              >{isExpanded ? 'Ver menos' : 'Ver mais'}</button>
                            )}
                          </>
                        );
                      })()}
                      {(isAdmin || token) && (
                        <div className="content__actions content__actions--below" aria-hidden="false">
                          <button className="content__action-btn content__action-btn--edit" onClick={() => openEdit(item)} aria-label="Editar conteúdo">Editar</button>
                          <button className="content__action-btn content__action-btn--delete" onClick={() => handleDelete(item)} aria-label="Excluir conteúdo">Remover</button>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="content__image-container">
                    {isVisible && item && item.image ? (
                      <img
                        src={decodeBase64Image(item.image)}
                        alt={item.title}
                        className="content__image"
                        loading="lazy"
                      />
                    ) : (
                      <div className="content__image-placeholder" aria-hidden="true">Sem imagem</div>
                    )}
                  </div>
                </div>
              </div>
            )})}
          </div>
        </div>
      </div>
      {showCreate && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal">
            <div className="modal__header">
              <div className="modal__title">{editingItem ? 'Editar conteúdo' : 'Criar novo conteúdo'}</div>
              <button className="modal__close" onClick={editingItem ? closeEdit : closeCreate} aria-label="Fechar">✕</button>
            </div>
            <form onSubmit={submitCreate}>
              <div className="modal__body">
                <div ref={leftColRef}>
                  {!editingItem ? (
                    <div className="form-field">
                      <label>Tipo</label>
                      <select value={createType} onChange={(e) => setCreateType(e.target.value)}>
                        <option value="news">Notícia</option>
                        <option value="event">Evento</option>
                        <option value="material">Material</option>
                      </select>
                    </div>
                  ) : (
                    <div className="form-field">
                      <label>Tipo</label>
                      <div className={`content__type content__type--${editingItem.__type}`}>{typeLabel(editingItem.__type)}</div>
                    </div>
                  )}
                  <div ref={titleFieldRef} className="form-field" style={{ marginTop: '1rem' }}>
                    <label>Título</label>
                    <input type="text" value={formTitle} onChange={(e) => setFormTitle(e.target.value.slice(0, 200))} required maxLength={200} />
                  </div>
                  <div ref={subtitleFieldRef} className="form-field" style={{ marginTop: '1rem' }}>
                    <label>Subtítulo (máx. {editingItem ? limits[editingItem.__type] : limits[createType]})</label>
                    <textarea
                      value={formSubtitle}
                      onChange={(e) => {
                        const max = editingItem ? limits[editingItem.__type] : limits[createType];
                        setFormSubtitle((e.target.value || '').slice(0, max));
                      }}
                      required
                      maxLength={editingItem ? limits[editingItem.__type] : limits[createType]}
                    />
                  </div>
                  <div className="form-field" style={{ marginTop: '1rem' }}>
                    <label>Imagem (opcional)</label>
                    <input type="file" accept="image/*" onChange={handleFileChange} />
                  </div>
                </div>
                <div className="preview-col">
                  <div ref={previewContainerRef} className="image-preview__container">
                    {formImagePreview ? (
                      <img src={formImagePreview} alt="Preview" className="image-preview" />
                    ) : (
                      <div className="image-preview__placeholder">Preview da imagem</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="modal__footer">
                <button type="button" className="btn btn--ghost" onClick={editingItem ? closeEdit : closeCreate}>Cancelar</button>
                <button type="submit" className="btn btn--primary">{editingItem ? 'Salvar alterações' : 'Criar'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contents;
