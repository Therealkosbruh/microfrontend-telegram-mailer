# micro-front-mailer

Микрофронтенд на React - форма обратной связи с отправкой сообщений через Telegram Bot API. Подключается в любое хост-приложение через Module Federation.

---

## Стек

| Категория | Технология |
|---|---|
| Формы | react-hook-form + zod + @hookform/resolvers |
| Запросы | @tanstack/react-query + ky |
| Стили | SCSS Modules |
| Сборка | Vite 5 |
| Микрофронтенд | @originjs/vite-plugin-federation (Module Federation) |
| Деплой | Docker + nginx |
| API | Telegram Bot API (sendMessage, HTML parse_mode) |

---

## Что реализовано

- Форма обратной связи: имя, email, телефон, тема, сообщение
- Floating label с анимацией
- Маска телефона `+7 (###) ###-##-##` с фабричным паттерном
- Кастомный select-дропдаун 
- Валидация через zod-схемы с русскими сообщениями об ошибках
- Анимационная кнопки отправки 
- Состояния полей: `default / valid / invalid / empty` через `data-state`
- Поддержка тёмной и светлой темы (родительского приложения) через пропсы
- Error/Success Popup через `createPortal` с glass-эффектом
- Отправка сообщения в Telegram
- CORS-контроль через nginx `map` с вайтлистом origins

---

## Пропсы

```tsx
type Props = {
  mainColor: string   // основной цвет (границы, кнопка, метки)
  siteName:  string   // название сайта хоста
  isDark?:   boolean  // тёмная тема: белый текст (default: false)
  bgColor?:  string   // цвет фона за формой для эффекта label
}
```

Пример применения:
```tsx
<MailerFormWidget
  mainColor="#7c3aed"
  siteName="My Site"
  isDark
  bgColor="#0f0f0f"
/>
```

---

## Использование в хост-приложении

### 1. Настройка Vite хоста

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'host',
      remotes: {
        microFrontMailer: 'http://localhost:4173/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  build: {
    target: 'esnext',
  },
})
```

### 2. Декларация типов

```ts
// src/declarations.d.ts
declare module 'microFrontMailer/MailerForm' {
  import type { ComponentType } from 'react'

  type MailerFormProps = {
    mainColor: string
    siteName:  string
    isDark?:   boolean
    bgColor?:  string
  }

  const MailerFormWidget: ComponentType<MailerFormProps>
  export default MailerFormWidget
}
```

### 3. Итоговое подключение компонента в layout'е родителя

```tsx
import { lazy, Suspense } from 'react'

const MailerForm = lazy(() => import('microFrontMailer/MailerForm'))

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MailerForm
        mainColor="#7c3aed"
        siteName="My Site"
        isDark
        bgColor="#0f0f0f"
      />
    </Suspense>
  )
}
```

---

## Переменные окружения

Преобразование `.env.example` в `.env`:

```env
VITE_TELEGRAM_BOT_TOKEN=
VITE_TELEGRAM_CHAT_ID=
```

---

## Запуск для разработки

```bash
npm install
cp .env.example .env   

npm run dev            # http://localhost:5174
```

Дополнительные команды:

```bash
npm run build          # production-сборка
npm run preview        # preview
npm run test           # юнит-тесты 
npm run coverage       # покрытие
npm run lint           # ESLint
```

---

## Запуск через Docker

```bash
cp .env.example .env   

docker compose up --build
```

Форма доступна на `http://localhost:4173`.  
`remoteEntry.js` — `http://localhost:4173/assets/remoteEntry.js`.


> **Примечание:** переменные окружения запекаются в бандл на этапе сборки (Vite). При смене токенов необходима пересборка образа.

---

## CORS

nginx разрешает загрузку federation-чанков только с доверенных origins.  
Список редактируется в `nginx.conf`:

```nginx
map $http_origin $cors_origin {
    default                        "";
    ~^http://localhost(:\d+)?$     "$http_origin";
    # production: "https://your-domain.com" "$http_origin";
}
```

---

## Конечный результат

**Тёмная тема**

![Dark theme](public/docs/dark.png)

**Светлая тема**

![Light theme](public/docs/light.png)
