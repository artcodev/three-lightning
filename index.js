// index.js
export function placeholder() {
    if (typeof console !== 'undefined') {
        console.warn(
            '[three-lightning] Placeholder release. API is work in progress and will change.'
        );
    }
    return 'three-lightning placeholder';
}
