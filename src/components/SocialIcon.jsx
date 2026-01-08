// src/components/SocialIcon.jsx

function SocialIcon({ href, IconComponent, label, brandColor }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={`
        text-3xl cursor-pointer 
        text-gray-400 
        hover:${brandColor} 
        hover:scale-120 
        transition-all duration-300 ease-out
      `}
        >
            <IconComponent />
        </a>
    );
}

export default SocialIcon;