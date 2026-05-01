export default function StatusBadge({ status }) {
	const map = {
		Pending: 'bg-yellow-100 text-yellow-800',
		'In Progress': 'bg-blue-100 text-blue-800',
		Assigned: 'bg-purple-100 text-purple-800',
		Completed: 'bg-green-100 text-green-800'
	};
	const cls = map[status] || 'bg-gray-100 text-gray-800';
	return <span className={`px-2 py-1 rounded text-xs font-medium ${cls}`}>{status}</span>;
}

