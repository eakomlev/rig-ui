# RIG UI

Компактная библиотека компонентов React и TypeScript для операторских панелей. Темы используют CSS-переменные, приборы и тренды рисуются встроенным SVG. Демонстрационные данные генерируются локально.

## Запуск

Для разработки используйте Node.js 22.12+ и npm.

~~~sh
npm ci
npm run storybook
~~~

В каталоге откройте **Dashboard → Pump station → Live**. В разделе **Components** у каждого компонента есть отдельная история. Тема переключается в панели Storybook, на дашборде также есть собственная кнопка. Команда `npm run dev` открывает дашборд через Vite.

## Использование библиотеки

~~~sh
npm run build
npm pack
~~~

Установите созданный архив в React-приложении. Оберните корень интерфейса в `ThemeProvider`. При точечном импорте сборщик подключает CSS провайдера и выбранных компонентов.

~~~tsx
import { ThemeProvider } from 'rig-ui/ThemeProvider';
import { Metric } from 'rig-ui/Metric';
import { Status } from 'rig-ui/Status';

export function PressureReading() {
  return (
    <ThemeProvider mode="dark">
      <Metric label="Discharge pressure" value="6.42" unit="bar"
        detail={<Status tone="ok">Running</Status>} />
    </ThemeProvider>
  );
}
~~~

`ThemeProvider` принимает `mode="dark"` (по умолчанию) или `mode="light"`. Хук `useRigTheme()` возвращает текущий режим. Цветовые токены с префиксом `--rig-` можно переопределить в CSS. React и React DOM предоставляет приложение.

Каждый публичный компонент находится в `src/<Component>/`, рядом лежат `index.tsx` и `style.css`. Именованные импорты из `rig-ui` также доступны. Для совместимости сохранены имя `Theme` и общий файл `rig-ui/style.css`.

## Пользовательские стили

Настройки шрифта и палитры передаются через `theme`. Размер задаётся в CSS-пикселях, по умолчанию 14. Заголовки, подписи и показания масштабируются пропорционально. `fontFamily` применяется также к показаниям приборов. Чтобы задать им отдельный шрифт, укажите `monoFontFamily`.

~~~tsx
import { ThemeProvider, type RigTheme } from 'rig-ui/ThemeProvider';

const theme: RigTheme = {
  fontSize: 16,
  fontFamily: 'Arial, sans-serif',
  monoFontFamily: 'Consolas, monospace',
  colors: {
    light: { bg: '#f5f7fb', accent: '#2049a3' },
    dark: { bg: '#121722', accent: '#98bcff' }
  }
};

<ThemeProvider mode="dark" theme={theme}><App /></ThemeProvider>
~~~

Для каждого режима можно переопределить отдельные цвета: `bg`, `panel`, `raised`, `line`, `grid`, `text`, `muted`, `accent`, `ok`, `warn`, `danger`, `backdrop`. Примеры доступны в **Components → ThemeProvider → Custom Theme** и **Dashboard → Pump station → Custom Theme**.

Все компоненты, включая `ThemeProvider`, принимают `className`. Класс добавляется на корневой элемент рядом с базовым классом компонента. Например, `<Panel className="station-controls" title="Контроллер">…</Panel>` создаёт секцию с классами `rig-panel station-controls`.

У `TextField`, `NumberField`, `TextArea` и `Checkbox` переданный класс также сохраняется на вложенном поле для совместимости с существующими стилями.

## Симуляция

Одна выборка в секунду, история давления до двух минут и до 40 событий. В режиме Auto контроллер ведёт давление к применённой уставке, в Manual используется фиксированная рабочая точка. Остановку нужно подтвердить. Пауза Live sampling замораживает выборку. Команды оператора записываются в журнал.

`npm run build-storybook` собирает статический каталог в `storybook-static/`.
