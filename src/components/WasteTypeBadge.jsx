const typeStyles = {
	Organic: { cls: 'bg-green-100 text-green-800 border-green-200', label: 'Organic', icon: '🌿' },
	Plastic: { cls: 'bg-blue-100 text-blue-800 border-blue-200', label: 'Plastic', icon: '🧴' },
	Metal: { cls: 'bg-slate-100 text-slate-800 border-slate-200', label: 'Metal', icon: '🔩' },
	Paper: { cls: 'bg-yellow-100 text-yellow-800 border-yellow-200', label: 'Paper', icon: '📄' },
	Mixed: { cls: 'bg-red-100 text-red-800 border-red-200', label: 'Mixed', icon: '🗑️' },
	Hazardous: { cls: 'bg-orange-100 text-orange-800 border-orange-200', label: 'Hazardous', icon: '☣️' },
	'E-Waste': { cls: 'bg-purple-100 text-purple-800 border-purple-200', label: 'E-Waste', icon: '🔌' }
};

export default function WasteTypeBadge({ wasteType, confidence }) {
	const key = wasteType && typeStyles[wasteType] ? wasteType : 'Mixed';
	const t = typeStyles[key];
	const conf =
		typeof confidence === 'number' && Number.isFinite(confidence)
			? Math.round(confidence * 100)
			: null;

	return (
		<span
			className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded border ${t.cls}`}
			title={conf !== null ? `Confidence: ${conf}%` : undefined}
		>
			<span aria-hidden="true">{t.icon}</span>
			<span className="font-medium">{t.label}</span>
			{conf !== null ? <span className="opacity-80">{conf}%</span> : null}
		</span>
	);
}

