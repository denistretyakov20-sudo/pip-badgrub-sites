# pip-badgrub-sites

Статические сайты **policeinparis.com** и **badgrub.ru** (Astro 7 + Tailwind 4), общие компоненты в `shared/`.

## Timeweb Cloud Apps (Frontend)

| Сайт | Команда сборки | Директория сборки | Node |
|---|---|---|---|
| policeinparis.com | `npm run build:pip` | `sites/policeinparis/dist` | >= 20 |
| badgrub.ru | `npm run build:badgrub` | `sites/badgrub/dist` | >= 20 |

Зависимости ставятся автоматически (`npm install`) из корневого `package-lock.json` (npm workspaces).

## EPK

Полноразмерные материалы EPK (оригиналы фото, логотипы, PDF, ZIP-паки) лежат в Timeweb S3:
`https://s3.twcstorage.ru/pip-epk-media/epk/<имя файла>` (см. `shared/epk-s3.ts`).
В репозитории только веб-превью.

## Форма букинга

Отправляет заявку на публичный Cloudflare Worker `pip-booking`; адрес можно переопределить переменной `PUBLIC_BOOKING_ENDPOINT`.
