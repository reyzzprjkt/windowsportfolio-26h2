// App icons are real vector SVGs in /public/icons, traced from the win11React
// icon set (CC0-1.0) — see README "Icon credits" and scripts/convert-icons.py.
export default function AppIcon({ id, size = 24, className = "" }) {
  return (
    <img
      src={`/icons/${id}.svg`}
      alt=""
      draggable={false}
      className={className}
      style={{ width: size, height: size }}
    />
  );
}
