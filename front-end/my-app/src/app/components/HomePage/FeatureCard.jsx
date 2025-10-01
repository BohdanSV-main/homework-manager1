// FeatureCard.jsx
export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="flex flex-col items-start gap-2 max-w-sm">
      <div className="text-2xl">{icon}</div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}
