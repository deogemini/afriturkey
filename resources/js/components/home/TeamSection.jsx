import { Fragment } from 'react';
import { useSiteData } from '../../context/SiteDataContext';

const groups = [
    { key: 'leadership', index: '01', title: 'Specialists & Leadership', note: 'Clinical and administrative leadership' },
    { key: 'clinical', index: '02', title: 'Clinical Care & Support', note: 'Professional care throughout your visit' },
    { key: 'operations', index: '03', title: 'Patient Experience & Operations', note: 'Keeping every detail thoughtfully coordinated' },
];

function LeadCard({ member }) {
    return (
        <article className="team-card team-card-v08">
            <div className="team-portrait team-portrait-v08">
                <span aria-hidden="true" className="team-portrait-arc"></span>
                {member.photo ? (
                    <img alt={member.name} className="team-photo-v31" decoding="async" loading="lazy" src={member.photo} />
                ) : (
                    <div aria-hidden="true" className="avatar team-lead-initial">
                        {member.initials}
                    </div>
                )}
                <span className="team-portrait-tag">TEAM PROFILE</span>
            </div>
            <div className="team-description">
                <small>{member.category}</small>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
            </div>
        </article>
    );
}

function MiniCard({ member }) {
    return (
        <article className="team-mini-card">
            {member.photo ? (
                <img alt={member.name} className="team-mini-photo-v31" decoding="async" loading="lazy" src={member.photo} />
            ) : (
                <div aria-hidden="true" className="team-mini-avatar">{member.initials}</div>
            )}
            <div className="team-mini-content">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
            </div>
        </article>
    );
}

export default function TeamSection() {
    const { team } = useSiteData();

    return (
        <section className="section team-section-v08" id="team">
            <div className="container">
                <div className="section-head">
                    <div>
                        <span className="eyebrow">OUR TEAM</span>
                        <h2>
                            Dedicated people.
                            <br />
                            Exceptional patient care.
                        </h2>
                    </div>
                    <p>Meet the professionals behind AfriTurkiye — from specialist treatment to patient support, sterilization and clinic operations.</p>
                </div>
                {groups.map((group) => {
                    const members = team.filter((m) => m.team_group === group.key);
                    if (!members.length) {
                        return null;
                    }
                    const isLead = group.key === 'leadership';
                    const gridClass = isLead ? 'team-grid team-grid-lead-v08' : `team-mini-grid team-mini-grid-${Math.min(members.length, 4)}-v08`;
                    return (
                        <Fragment key={group.key}>
                            <div className="team-group-head">
                                <div>
                                    <span className="team-index">{group.index}</span>
                                    <h3>{group.title}</h3>
                                </div>
                                <p>{group.note}</p>
                            </div>
                            <div className={gridClass}>
                                {members.map((member) => (isLead ? <LeadCard key={member.id} member={member} /> : <MiniCard key={member.id} member={member} />))}
                            </div>
                        </Fragment>
                    );
                })}
            </div>
        </section>
    );
}
