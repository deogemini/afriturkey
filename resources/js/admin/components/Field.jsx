/**
 * One labelled form control for the admin forms, driven by a field definition:
 * { name, label, type: text|textarea|number|checkbox|select|image|file|date|email|url, options, help, accept }
 */
export default function Field({ field, value, error, onChange, onFile, currentFile }) {
    const id = `f-${field.name}`;
    const common = { id, name: field.name, 'aria-invalid': !!error, disabled: field.disabled };

    let control;
    switch (field.type) {
        case 'textarea':
            control = <textarea {...common} rows={field.rows ?? 3} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />;
            break;
        case 'checkbox':
            return (
                <div className="adm-field adm-field-check">
                    <label htmlFor={id}>
                        <input {...common} type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
                        {field.label}
                    </label>
                    {field.help && <small className="adm-help">{field.help}</small>}
                    {error && <small className="adm-error">{error}</small>}
                </div>
            );
        case 'select':
            control = (
                <select {...common} value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
                    {field.options.map(([optionValue, optionLabel]) => (
                        <option key={optionValue} value={optionValue}>
                            {optionLabel}
                        </option>
                    ))}
                </select>
            );
            break;
        case 'image':
        case 'file':
            control = (
                <div className="adm-upload">
                    {field.type === 'image' && currentFile && <img src={currentFile} alt="" className="adm-thumb-lg" />}
                    {field.type === 'file' && currentFile && (
                        <a href={currentFile} target="_blank" rel="noreferrer">
                            Current file ↗
                        </a>
                    )}
                    <input {...common} type="file" accept={field.accept ?? (field.type === 'image' ? 'image/*' : undefined)} onChange={(e) => onFile(e.target.files[0] ?? null)} />
                </div>
            );
            break;
        default:
            control = (
                <input
                    {...common}
                    type={field.type ?? 'text'}
                    value={value ?? ''}
                    onChange={(e) => onChange(e.target.value)}
                    min={field.type === 'number' ? 0 : undefined}
                />
            );
    }

    return (
        <div className={`adm-field${field.wide ? ' adm-wide' : ''}`}>
            <label htmlFor={id}>{field.label}</label>
            {control}
            {field.help && <small className="adm-help">{field.help}</small>}
            {error && <small className="adm-error">{error}</small>}
        </div>
    );
}
