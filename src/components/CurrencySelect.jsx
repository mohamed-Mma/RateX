import { useEffect, useMemo, useRef, useState } from 'react';
import Flag from './Flag.jsx';

export default function CurrencySelect({ id, label, value, onChange, currencies }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const input = useRef(null);
  const btn = useRef(null);
  const current = currencies.map[value];

  const items = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return currencies.list;
    return currencies.list.filter(
      (c) =>
        c.code.toLowerCase().includes(s) ||
        c.name.toLowerCase().includes(s) ||
        c.country.toLowerCase().includes(s) ||
        (c.symbol || '').toLowerCase() === s
    );
  }, [q, currencies]);

  useEffect(() => {
    if (!open) return undefined;
    const h = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [open]);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => setActive(0), [q]);

  useEffect(() => {
    if (open) document.getElementById(`${id}-opt-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open, id]);

  const choose = (c) => {
    onChange(c.code);
    setOpen(false);
    setQ('');
    btn.current?.focus();
  };

  const onKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, items.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (items[active]) choose(items[active]);
    } else if (e.key === 'Escape') {
      setOpen(false);
      btn.current?.focus();
    }
  };

  return (
    <div className="select" ref={root}>
      <span className="field-label" id={`${id}-label`}>
        {label}
      </span>
      <button
        ref={btn}
        type="button"
        className="select-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}-btn-text`}
        onClick={() => setOpen((o) => !o)}
      >
        <Flag cur={current} />
        <span className="select-text" id={`${id}-btn-text`}>
          <strong>{value}</strong>
          <small>{current?.name || ''}</small>
        </span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className="select-pop">
          <input
            ref={input}
            className="select-search"
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={`${id}-list`}
            aria-activedescendant={items[active] ? `${id}-opt-${active}` : undefined}
            aria-label={`Search ${label} currency`}
            placeholder="Search code, currency or country…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            autoComplete="off"
            spellCheck="false"
          />
          <ul className="select-list" id={`${id}-list`} role="listbox" aria-label={`${label} currencies`}>
            {items.length === 0 && <li className="select-empty">No match for “{q}”</li>}
            {items.map((c, i) => (
              <li
                key={c.code}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={c.code === value}
                className={`select-opt${i === active ? ' is-active' : ''}${c.code === value ? ' is-selected' : ''}`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(c)}
                onMouseMove={() => setActive(i)}
              >
                <Flag cur={c} size={24} />
                <span className="select-text">
                  <strong>{c.code}</strong>
                  <small>
                    {c.name}
                    {c.country && c.type === 'currency' ? ` · ${c.country}` : ''}
                  </small>
                </span>
                {c.type !== 'currency' && <span className="tag">{c.type}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
