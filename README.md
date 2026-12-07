# Тахмазов Илья · Go Backend Developer

Одностраничное резюме на Next.js. Данные резюме хранятся в `app/resume.ts`.

## Локальный запуск

Понадобится Node.js 22 или новее.

```bash
npm ci
npm run dev
```

Откройте http://localhost:3000. Команда `npm run build` создаёт статическую сборку в каталоге `out/`.

## GitHub Pages

1. Создайте репозиторий на GitHub и отправьте файлы проекта в ветку `main`.
2. Откройте **Settings → Pages**, в поле **Source** выберите **GitHub Actions**.
3. Во вкладке **Actions** запустите **Publish résumé to GitHub Pages**. Следующие push в `main` запустят публикацию автоматически.

GitHub Actions передаёт в сборку путь сайта. Один и тот же workflow подходит для `username.github.io/repository/` и публикации в корне `username.github.io`.

В дизайне использованы принципы [Unslop Дамира Соколовского](https://github.com/heydamir/unslop/tree/main/skills/unslop).
