import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Play } from "lucide-react";
import { API_URL } from "../../api";

const fetchLatestVideo = async () => {
  const { data } = await axios.get(`${API_URL}/api/latest-video/`);
  return data;
};

const getYouTubeVideoId = (url) => {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.slice(1) || null;
    }
    return parsed.searchParams.get("v");
  } catch {
    return null;
  }
};

const LatestVideo = () => {
  const [activated, setActivated] = useState(false);
  const { data, isLoading, error } = useQuery({
    queryKey: ["latestVideo"],
    queryFn: fetchLatestVideo,
  });

  if (isLoading || error || !data?.youtube_url) return null;

  const videoId = getYouTubeVideoId(data.youtube_url);
  if (!videoId) return null;

  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div className="flex justify-center items-center mt-8 mb-4 md:my-10">
      <div className="relative w-full max-w-[96%] h-[300px] md:h-[500px] lg:h-[700px] bg-black overflow-hidden">
        {activated ? (
          <iframe
            className="w-full h-full"
            src={embedUrl}
            title="Teak Heirlooms featured video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setActivated(true)}
            aria-label="Play Teak Heirlooms featured video"
            className="group relative w-full h-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C0300]"
          >
            <img
              src={thumbnailUrl}
              alt="Teak Heirlooms featured video thumbnail"
              width="480"
              height="360"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-black/25 flex items-center justify-center transition-colors group-hover:bg-black/35">
              <span className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-[#9C0300] text-white shadow-lg transition-transform group-hover:scale-110">
                <Play className="h-7 w-7 md:h-9 md:w-9 ml-1 fill-white" />
              </span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
};

export default LatestVideo;
