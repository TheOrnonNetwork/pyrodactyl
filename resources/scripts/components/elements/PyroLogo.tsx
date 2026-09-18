// million-ignore
//
// Ornon (The Ornon Network) logo. The art lives at public/ornon-logo.svg and is
// referenced by URL (not inlined/bundled), so the logo can be swapped by
// replacing that one file with no JS rebuild. It renders as a height-driven
// image (w-auto) so it fills the login / sidebar / mobile-top-bar slots at its
// natural aspect ratio.
const Logo = ({ className, uniqueId: _uniqueId }: { className?: string; uniqueId?: string } = {}) => {
    return (
        <img
            src='/ornon-logo.svg'
            alt='Ornon'
            draggable={false}
            className={className || 'block h-full w-auto shrink-0'}
        />
    );
};

export default Logo;
