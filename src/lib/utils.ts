import { format } from "date-fns";
import { id } from "date-fns/locale";

export function formatDate(dateInput: string | Date) {
  return format(new Date(dateInput), "dd MMMM yyyy", { locale: id });
}

export function formatDateRange(startInput: string | Date, endInput: string | Date) {
  const start = new Date(startInput);
  const end = new Date(endInput);

  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${format(start, "dd", { locale: id })}-${format(end, "dd MMMM yyyy", { locale: id })}`;
  }

  return `${formatDate(start)} - ${formatDate(end)}`;
}

export function getYoutubeVideoId(url: string) {
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/);
  return match?.[1] ?? null;
}

export function getYoutubeEmbedUrl(url: string) {
  const id = getYoutubeVideoId(url);
  return id ? `https://www.youtube.com/embed/${id}` : null;
}

export function getYoutubeThumbnail(url: string) {
  const id = getYoutubeVideoId(url);
  return id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : null;
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
