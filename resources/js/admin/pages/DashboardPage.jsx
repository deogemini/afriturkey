import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../api';
import StatusPill from '../components/StatusPill';

const formatDate = (iso) => new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

export default function DashboardPage() {
    const [data, setData] = useState(null);

    useEffect(() => {
        adminApi.get('dashboard').then((res) => setData(res.data));
    }, []);

    if (!data) {
        return <p className="adm-muted">Loading…</p>;
    }

    const stats = [
        ['New requests', data.appointments.new, '/admin/appointments?status=new', true],
        ['Requests this week', data.appointments_this_week, '/admin/appointments'],
        ['Booked', data.appointments.booked, '/admin/appointments?status=booked'],
        ['Active services', data.services, '/admin/services'],
        ['Team members', data.team_members, '/admin/team'],
        ['Published cases', data.cases, '/admin/cases'],
    ];

    return (
        <div>
            <div className="adm-page-head">
                <div>
                    <h1>Dashboard</h1>
                    <p>An overview of appointment requests and website content.</p>
                </div>
            </div>
            <div className="adm-stats">
                {stats.map(([label, value, to, highlight]) => (
                    <Link key={label} to={to} className={`adm-stat${highlight && value > 0 ? ' adm-stat-hot' : ''}`}>
                        <span>{label}</span>
                        <strong>{value}</strong>
                    </Link>
                ))}
            </div>
            <div className="adm-card">
                <div className="adm-card-head">
                    <h2>Latest appointment requests</h2>
                    <Link to="/admin/appointments" className="adm-link">
                        View all →
                    </Link>
                </div>
                {data.recent.length === 0 ? (
                    <p className="adm-muted">No requests yet. They appear here when visitors use the website form.</p>
                ) : (
                    <div className="adm-table-wrap">
                        <table className="adm-table">
                            <thead>
                                <tr>
                                    <th>Received</th>
                                    <th>Name</th>
                                    <th>Phone</th>
                                    <th>Email</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.recent.map((r) => (
                                    <tr key={r.id}>
                                        <td>{formatDate(r.created_at)}</td>
                                        <td>{r.name}</td>
                                        <td>
                                            <a href={`tel:${r.phone}`}>{r.phone}</a>
                                        </td>
                                        <td>
                                            <a href={`mailto:${r.email}`}>{r.email}</a>
                                        </td>
                                        <td>
                                            <StatusPill status={r.status} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
