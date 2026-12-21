import { useState } from 'react';
import { useSiteData } from '../../context/SiteDataContext';

const audiences = ['Dentists', 'Dental Therapists', 'Oral Hygienists', 'Dental Nurses'];

const learningAreas = [
    ['01', 'SPECIALTY', 'Orthodontics'],
    ['02', 'SPECIALTY', 'Endodontics'],
    ['03', 'SPECIALTY', 'Implantology'],
    ['04', 'SPECIALTY', 'Prosthodontics'],
    ['05', 'SPECIALTY', 'Periodontology'],
    ['06', 'SPECIALTY', 'Dentofacial Orthopedics'],
    ['07', 'SPECIALTY', 'Restorative & Aesthetic Dentistry'],
    ['08', 'TECHNOLOGY', 'Digital Dentistry & CBCT'],
    ['09', 'SPECIALTY', 'Oral Surgery'],
    ['10', 'SPECIALTY', 'Pediatric Dentistry'],
    ['11', 'CLINICAL CARE', 'Preventive Care & Oral Hygiene'],
    ['12', 'CLINICAL CARE', 'Dental Nursing & Infection Control'],
];

const professions = ['Dentist', 'Dental Therapist', 'Oral Hygienist', 'Dental Nurse', 'Dental Student', 'Other dental professional'];

const initialForm = {
    fullName: '',
    profession: '',
    email: '',
    phone: '',
    city: '',
    workplace: '',
    course: 'General training enquiry — no course announced yet',
    registration: '',
    message: '',
    consent: false,
};

export default function TrainingCenterSection() {
    const { settings } = useSiteData();
    const [form, setForm] = useState(initialForm);
    const [status, setStatus] = useState('');
    const recipient = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email ?? '') ? settings.email : 'info@afriturkiye.com';

    const update = (field) => (event) => {
        const value = field === 'consent' ? event.target.checked : event.target.value;
        setForm((current) => ({ ...current, [field]: value }));
    };

    const prepareEmail = (event) => {
        event.preventDefault();

        const subject = `Training application enquiry — ${form.course}`;
        const fields = [
            ['Full name', form.fullName],
            ['Profession', form.profession],
            ['Email', form.email],
            ['Phone / WhatsApp', form.phone],
            ['City / Country', form.city],
            ['Workplace / Institution', form.workplace],
            ['Programme', form.course],
            ['Professional registration number', form.registration],
            ['Additional information', form.message],
        ];
        const body = [
            'AfriTurkiye Training Center — application enquiry',
            '',
            ...fields.map(([label, value]) => `${label}: ${value.trim() || '—'}`),
            '',
            'I consent to being contacted about this application.',
            '',
            'Please confirm availability and next steps.',
        ].join('\n');

        setStatus('Your email app should open with a prepared application. Review it and press Send. No application has been submitted by the website.');
        window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    return (
        <section aria-labelledby="training-center-title" className="section afri-training" id="training-center">
            <div className="container">
                <div className="section-head">
                    <div>
                        <span className="eyebrow">PROFESSIONAL EDUCATION · AFRITURKIYE</span>
                        <h2 id="training-center-title">
                            AfriTurkiye
                            <br />
                            <span className="afri-heading-accent">Training Center.</span>
                        </h2>
                    </div>
                    <p>A dedicated space for practical dental education, professional development, workshops and future course announcements.</p>
                </div>

                <div aria-label="Training audiences" className="afri-training-intro">
                    {audiences.map((audience) => (
                        <span className="afri-audience" key={audience}>{audience}</span>
                    ))}
                </div>

                <div className="afri-learning-head">
                    <div>
                        <span className="afri-training-label">AREAS OF LEARNING</span>
                        <h3>Areas of learning</h3>
                    </div>
                    <p>Our training interests span specialist dentistry, modern clinical workflows and team-based care. Specific courses will be announced separately.</p>
                </div>
                <div className="afri-learning-grid">
                    {learningAreas.map(([number, category, title]) => (
                        <article className="afri-learning-card" key={number}>
                            <span className="afri-learning-number">{number} / {category}</span>
                            <h4>{title}</h4>
                        </article>
                    ))}
                </div>

                <div className="afri-upcoming">
                    <div className="afri-program-copy">
                        <span className="afri-training-label">UPCOMING TRAINING</span>
                        <h3>
                            Learn. Practise.
                            <br />
                            Advance.
                        </h3>
                        <p>Workshop dates, eligibility, facilitators, registration details and course materials will be published once confirmed.</p>
                        <a href={`mailto:${recipient}?subject=${encodeURIComponent('AfriTurkiye Training Center Enquiry')}`}>
                            Ask about training <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                    <div aria-live="polite" className="afri-course-empty" role="status">
                        <strong>No upcoming sessions announced yet.</strong>
                        <p>Scheduled courses and workshops will appear here as they become available.</p>
                    </div>
                </div>

                <div aria-labelledby="training-registration-title" className="afri-training-application" id="training-registration">
                    <span className="eyebrow">TRAINING APPLICATIONS</span>
                    <h3 id="training-registration-title">Register your interest</h3>
                    <p className="afri-application-intro">
                        Interested in professional dental training? Complete the form below. Once a course is announced, select it from the list to make a
                        course-specific application enquiry.
                    </p>
                    <form className="afri-training-form" onSubmit={prepareEmail}>
                        <div className="fields">
                            <div className="field">
                                <label htmlFor="training-name">Full name *</label>
                                <input autoComplete="name" id="training-name" maxLength="150" name="fullName" required value={form.fullName} onChange={update('fullName')} />
                            </div>
                            <div className="field">
                                <label htmlFor="training-profession">Profession *</label>
                                <select id="training-profession" name="profession" required value={form.profession} onChange={update('profession')}>
                                    <option value="">Select profession</option>
                                    {professions.map((profession) => (
                                        <option key={profession} value={profession}>{profession}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="field">
                                <label htmlFor="training-email">Email address *</label>
                                <input autoComplete="email" id="training-email" maxLength="180" name="email" required type="email" value={form.email} onChange={update('email')} />
                            </div>
                            <div className="field">
                                <label htmlFor="training-phone">Phone / WhatsApp *</label>
                                <input autoComplete="tel" id="training-phone" maxLength="40" name="phone" required type="tel" value={form.phone} onChange={update('phone')} />
                            </div>
                            <div className="field">
                                <label htmlFor="training-city">Country / City *</label>
                                <input autoComplete="address-level2" id="training-city" maxLength="120" name="city" required value={form.city} onChange={update('city')} />
                            </div>
                            <div className="field">
                                <label htmlFor="training-workplace">Workplace / Institution</label>
                                <input id="training-workplace" maxLength="180" name="workplace" value={form.workplace} onChange={update('workplace')} />
                            </div>
                            <div className="field wide">
                                <label htmlFor="training-course">Training programme *</label>
                                <select id="training-course" name="course" required value={form.course} onChange={update('course')}>
                                    <option value="General training enquiry — no course announced yet">General training enquiry — no course announced yet</option>
                                </select>
                            </div>
                            <div className="field wide">
                                <label htmlFor="training-registration-number">Professional registration number <span>(optional)</span></label>
                                <input id="training-registration-number" maxLength="120" name="registration" value={form.registration} onChange={update('registration')} />
                            </div>
                            <div className="field wide">
                                <label htmlFor="training-message">Additional information / questions</label>
                                <textarea id="training-message" maxLength="1200" name="message" rows="4" value={form.message} onChange={update('message')} />
                            </div>
                        </div>
                        <label className="afri-consent">
                            <input checked={form.consent} name="consent" required type="checkbox" onChange={update('consent')} />
                            <span>
                                I agree to share the information above with AfriTurkiye Training Center so the team can respond to my enquiry. Review the{' '}
                                <a href="/privacy-policy">Privacy Policy</a>. *
                            </span>
                        </label>
                        <div className="afri-submit-row">
                            <button className="btn" type="submit">Prepare application email <span aria-hidden="true">↗</span></button>
                            <span aria-live="polite" className="afri-form-status" role="status">{status}</span>
                        </div>
                        <p className="afri-form-disclaimer">Your details are not stored by this website, and a place is not reserved until the training team confirms it.</p>
                    </form>
                </div>
            </div>
        </section>
    );
}
