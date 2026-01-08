function GalleryImage({ src, alt }) {
    return (
        <img
            src={src}
            alt={alt}
            className="rounded-lg shadow-lg object-cover h-64 w-full"
        />
    );
}

export default GalleryImage;