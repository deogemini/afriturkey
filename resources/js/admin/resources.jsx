/**
 * Screen definitions for the generic ResourcePage.
 */
const thumb = (src) => (src ? <img src={src} alt="" className="adm-thumb" /> : <span className="adm-muted">—</span>);
const yesNo = (value, yes = 'Visible', no = 'Hidden') => <span className={`adm-pill ${value ? 'adm-pill-ok' : 'adm-pill-off'}`}>{value ? yes : no}</span>;
const order = { name: 'sort_order', label: 'Display order', type: 'number', help: 'Lower numbers appear first.' };

export const servicesConfig = {
    title: 'Services',
    intro: 'The six service cards on the home page. Each links to its detailed treatment guide, so services can be edited or hidden but not added or removed.',
    endpoint: 'services',
    itemLabel: 'Service',
    columns: [
        { key: 'image', label: 'Photo', render: (r) => thumb(r.image) },
        { key: 'name', label: 'Name' },
        { key: 'summary', label: 'Summary' },
        { key: 'is_active', label: 'Status', render: (r) => yesNo(r.is_active) },
    ],
    fileFields: { image_file: 'image' },
    fields: [
        { name: 'name', label: 'Name' },
        { name: 'badge', label: 'Photo badge', help: 'e.g. ACTUAL CLINIC PHOTO' },
        { name: 'summary', label: 'Summary', type: 'textarea', wide: true },
        { name: 'photo_description', label: 'Photo caption', wide: true },
        { name: 'image_file', label: 'Photo', type: 'image', wide: true, help: 'Leave empty to keep the current photo.' },
        { name: 'image_alt', label: 'Photo description (alt text)', wide: true },
        { name: 'is_enlargeable', label: 'Allow visitors to enlarge the photo', type: 'checkbox' },
        { name: 'enlarge_label', label: 'Enlarge button label' },
        { name: 'enlarge_note', label: 'Enlarged photo note' },
        { name: 'case_url', label: 'Linked case URL', help: 'e.g. /cases/bilateral' },
        { name: 'case_label', label: 'Linked case label' },
        order,
        { name: 'is_active', label: 'Show on website', type: 'checkbox' },
    ],
};

export const teamConfig = {
    title: 'Team members',
    intro: 'People shown in the “Our Team” section. Without a photo, the initials are shown.',
    endpoint: 'team-members',
    itemLabel: 'Team member',
    canCreate: true,
    canDelete: true,
    defaults: { team_group: 'clinical', sort_order: 50, is_active: true },
    columns: [
        { key: 'name', label: 'Name' },
        { key: 'role', label: 'Role' },
        { key: 'team_group', label: 'Group' },
        { key: 'is_active', label: 'Status', render: (r) => yesNo(r.is_active) },
    ],
    fileFields: { photo_file: 'photo' },
    fields: [
        { name: 'name', label: 'Full name' },
        { name: 'initials', label: 'Initials', help: 'Up to 4 letters' },
        { name: 'role', label: 'Role / title', wide: true },
        {
            name: 'team_group',
            label: 'Group',
            type: 'select',
            options: [
                ['leadership', 'Specialists & Leadership'],
                ['clinical', 'Clinical Care & Support'],
                ['operations', 'Patient Experience & Operations'],
            ],
        },
        { name: 'category', label: 'Category label', help: 'Shown above leadership names, e.g. Specialist Dentistry' },
        { name: 'photo_file', label: 'Profile photo', type: 'image', wide: true, help: 'Only add with the team member’s approval.' },
        order,
        { name: 'is_active', label: 'Show on website', type: 'checkbox' },
    ],
};

export const casesConfig = {
    title: 'Clinical cases',
    intro: 'Case cards in the “Clinical Cases” section. Full journey pages exist for bilateral, endodontic, all-on-4, all-on-5 and anterior.',
    endpoint: 'clinical-cases',
    itemLabel: 'Case',
    canCreate: true,
    canDelete: true,
    defaults: { layout: 'placeholder', section: 'more', sort_order: 50, is_published: true, has_full_journey: false },
    columns: [
        { key: 'image', label: 'Photo', render: (r) => thumb(r.image) },
        { key: 'title', label: 'Title' },
        { key: 'layout', label: 'Card style' },
        { key: 'is_published', label: 'Status', render: (r) => yesNo(r.is_published, 'Published', 'Draft') },
    ],
    fileFields: { image_file: 'image', secondary_image_file: 'secondary_image' },
    fields: [
        { name: 'title', label: 'Title', wide: true },
        { name: 'slug', label: 'Slug', help: 'Unique, e.g. ceramic-crowns' },
        { name: 'category', label: 'Category line' },
        { name: 'label', label: 'Tag / number', help: 'e.g. REAL PATIENT JOURNEY or 07' },
        {
            name: 'layout',
            label: 'Card style',
            type: 'select',
            options: [
                ['brief-photo', 'Photo card (more journeys)'],
                ['placeholder', 'Coming soon placeholder'],
                ['bilateral', 'Large photo card'],
                ['endodontic', 'Background photo card'],
                ['anterior', 'Aesthetic zone card'],
                ['paired-photo', 'Two-photo clinical card'],
                ['illustration', 'Illustration card'],
            ],
        },
        {
            name: 'section',
            label: 'Section',
            type: 'select',
            options: [
                ['featured', 'Top row'],
                ['more', 'More clinical journeys'],
            ],
        },
        { name: 'summary', label: 'Summary', type: 'textarea', wide: true },
        { name: 'image_file', label: 'Card photo', type: 'image', wide: true },
        { name: 'image_alt', label: 'Photo description (alt text)', wide: true },
        { name: 'secondary_image_file', label: 'Second clinical photo', type: 'image', wide: true, help: 'Optional second image for paired photo cards.' },
        { name: 'secondary_image_alt', label: 'Second photo description (alt text)', wide: true },
        { name: 'secondary_image_label', label: 'Second photo label', help: 'e.g. AT DELIVERY or AFTER' },
        { name: 'url', label: 'Link URL', help: 'e.g. /cases/all-on-4' },
        { name: 'cta_label', label: 'Link text' },
        { name: 'has_full_journey', label: 'Has a full journey page', type: 'checkbox' },
        order,
        { name: 'is_published', label: 'Published', type: 'checkbox' },
    ],
};

export const hoursConfig = {
    title: 'Opening hours',
    intro: 'Shown in the information strip below the hero.',
    endpoint: 'opening-hours',
    itemLabel: 'Opening hours row',
    canCreate: true,
    canDelete: true,
    defaults: { sort_order: 10, is_closed: false },
    columns: [
        { key: 'label', label: 'Days' },
        { key: 'hours', label: 'Hours' },
        { key: 'is_closed', label: 'Closed?', render: (r) => (r.is_closed ? 'Closed' : 'Open') },
    ],
    fields: [
        { name: 'label', label: 'Days', help: 'e.g. Monday – Thursday' },
        { name: 'hours', label: 'Hours', help: 'e.g. 9:00 AM – 5:30 PM' },
        { name: 'is_closed', label: 'Clinic closed on these days', type: 'checkbox' },
        order,
    ],
};

export const galleryConfig = {
    title: 'Hero gallery',
    intro: 'Photos in the “Inside AfriTurkiye” slideshow on the home page.',
    endpoint: 'gallery-slides',
    itemLabel: 'Slide',
    canCreate: true,
    canDelete: true,
    defaults: { sort_order: 10, is_active: true },
    columns: [
        { key: 'image', label: 'Photo', render: (r) => thumb(r.image) },
        { key: 'title', label: 'Caption' },
        { key: 'is_active', label: 'Status', render: (r) => yesNo(r.is_active) },
    ],
    fileFields: { image_file: 'image' },
    fields: [
        { name: 'title', label: 'Caption', wide: true },
        { name: 'image_file', label: 'Photo', type: 'image', wide: true },
        { name: 'image_alt', label: 'Photo description (alt text)', wide: true },
        { name: 'aria_label', label: 'Screen-reader slide name' },
        { name: 'dot_label', label: 'Screen-reader dot label', help: 'e.g. Show reception photograph' },
        order,
        { name: 'is_active', label: 'Show on website', type: 'checkbox' },
    ],
};

export const publicationsConfig = {
    title: 'Publications',
    intro: 'Magazine issues. Upload the PDF to enable the “Download original PDF” buttons.',
    endpoint: 'publications',
    itemLabel: 'Publication',
    columns: [
        { key: 'cover_image', label: 'Cover', render: (r) => thumb(r.cover_image) },
        { key: 'title', label: 'Title', render: (r) => `${r.title} · Vol ${r.volume} / Issue ${r.issue}` },
        { key: 'pdf_url', label: 'PDF', render: (r) => (r.pdf_url ? 'Uploaded' : <span className="adm-muted">None</span>) },
        { key: 'is_published', label: 'Status', render: (r) => yesNo(r.is_published, 'Published', 'Draft') },
    ],
    fileFields: { cover_file: 'cover_image', pdf_file: 'pdf_url' },
    fields: [
        { name: 'title', label: 'Title', wide: true },
        { name: 'volume', label: 'Volume', type: 'number' },
        { name: 'issue', label: 'Issue', type: 'number' },
        { name: 'published_on', label: 'Publication date', type: 'date' },
        { name: 'headline', label: 'Headline' },
        { name: 'description', label: 'Description', type: 'textarea', wide: true },
        { name: 'cover_file', label: 'Cover image', type: 'image', wide: true },
        { name: 'pdf_file', label: 'Magazine PDF', type: 'file', accept: 'application/pdf', wide: true, help: 'Up to 60 MB.' },
        { name: 'remove_pdf', label: 'Remove the current PDF', type: 'checkbox' },
        { name: 'is_published', label: 'Published', type: 'checkbox' },
    ],
};
