import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile, toBlobURL } from "@ffmpeg/util";

const ffmpeg = new FFmpeg();

let isLoaded = false;

export async function loadFFmpeg(onProgress = () => {}) {
  if (isLoaded) return;

  const baseURL =
    "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm";

  ffmpeg.on("progress", ({ progress }) => {
    onProgress(Math.round(progress * 100));
  });

  await ffmpeg.load({
    coreURL: await toBlobURL(
      `${baseURL}/ffmpeg-core.js`,
      "text/javascript"
    ),
    wasmURL: await toBlobURL(
      `${baseURL}/ffmpeg-core.wasm`,
      "application/wasm"
    )
  });

  isLoaded = true;
}

export async function convertToMP3(file, onProgress = () => {}) {
  if (!file) {
    throw new Error("Pilih file video terlebih dahulu.");
  }

  await loadFFmpeg(onProgress);

  const inputName = "aaldios_input";
  const outputName = "aaldios_output.mp3";

  try {
    await ffmpeg.writeFile(inputName, await fetchFile(file));

    await ffmpeg.exec([
      "-i", inputName,
      "-vn",
      "-c:a", "libmp3lame",
      "-q:a", "2",
      outputName
    ]);

    const data = await ffmpeg.readFile(outputName);

    return new Blob([data], {
      type: "audio/mpeg"
    });

  } finally {
    try {
      await ffmpeg.deleteFile(inputName);
      await ffmpeg.deleteFile(outputName);
    } catch (error) {
      console.warn("Pembersihan file sementara:", error);
    }
  }
}
