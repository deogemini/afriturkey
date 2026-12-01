export const STATUS_LABELS = {
    new: 'New',
    contacted: 'Contacted',
    booked: 'Booked',
    closed: 'Closed',
};

export default function StatusPill({ status }) {
    return <span className={`adm-pill adm-status-${status}`}>{STATUS_LABELS[status] ?? status}</span>;
}
