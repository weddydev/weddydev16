import { useState } from "react";
import { HiSpeakerWave, HiSpeakerXMark } from "react-icons/hi2";

export function AudioToggle() {
  const [on, setOn] = useState(false);
  return (
    <button
      onClick={() => setOn((v) => !v)}
      aria-label={on ? "Mute ambient sound" : "Play ambient sound"}
      className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full glass-strong text-gold shadow-gold transition hover:scale-110"
    >
      {on ? <HiSpeakerWave className="h-5 w-5" /> : <HiSpeakerXMark className="h-5 w-5" />}
      {on && (
        <audio
          autoPlay
          loop
          src="https://cdn.pixabay.com/audio/2022/10/30/audio_347111d654.mp3"
        />
      )}
    </button>
  );
}
