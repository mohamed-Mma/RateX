import { useEffect, useState } from 'react';

export default function Flag({ cur, size = 28 }) {
  const [bad, setBad] = useState(false);
  const cc = cur?.cc;
  useEffect(() => setBad(false), [cc]);

  if (!cc || bad) {
    return (
      <span className="flag flag--badge" style={{ width: size, height: size }} aria-hidden="true">
        {(cur?.code || '?').slice(0, 3)}
      </span>
    );
  }
  return (
    <img
      className="flag"
      src={`https://flagcdn.com/w40/${cc}.png`}
      srcSet={`https://flagcdn.com/w80/${cc}.png 2x`}
      width={size}
      height={size}
      alt=""
      loading="lazy"
      decoding="async"
      onError={() => setBad(true)}
    />
  );
}
