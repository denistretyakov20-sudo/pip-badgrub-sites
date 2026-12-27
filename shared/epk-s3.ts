// Полноразмерные материалы EPK (оригиналы фото, логотипы PNG/SVG/MP4, PDF, ZIP-паки)
// хранятся в Timeweb S3: https://s3.twcstorage.ru/pip-epk-media/epk/<имя файла>.
// В бакете файлы лежат плоско (без подпапок); имена файлов уникальны между брендами.
// Веб-превью (/epk/photos/*, /epk/logos/*.webp, обложки PDF) остаются на самом сайте.
export const EPK_S3_BASE = 'https://s3.twcstorage.ru/pip-epk-media/epk';

export function epkS3(pathOrName: string): string {
  if (!pathOrName) return pathOrName;
  if (/^https?:\/\//.test(pathOrName)) return pathOrName;
  const name = pathOrName.split('/').filter(Boolean).pop()!;
  return `${EPK_S3_BASE}/${encodeURIComponent(name)}`;
}
