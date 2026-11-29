interface VideoBackgroundProps {
  src: string;
  poster?: string;
}

export default function VideoBackground({
  src,
  poster
}: VideoBackgroundProps) {
  return (
    <div className="video-background">
      <video
        className="background-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
      >
        <source src={src} type="video/mp4" />
      </video>
      <div className="video-overlay" />
    </div>
  );
}
