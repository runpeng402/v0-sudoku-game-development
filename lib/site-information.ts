import type { SeoLocale } from "./seo-locales"

export const infoPages = ["about", "contact", "privacy", "terms"] as const
export type InfoPage = (typeof infoPages)[number]

export const infoTitles = {
  en: { about: "About SudokuStudio", contact: "Contact us", privacy: "Privacy policy", terms: "Terms of use" },
  zh: { about: "关于 SudokuStudio", contact: "联系我们", privacy: "隐私政策", terms: "使用条款" },
  es: { about: "Sobre SudokuStudio", contact: "Contacto", privacy: "Política de privacidad", terms: "Condiciones de uso" },
}

type PageCopy = { intro: string; sections: [string, string][] }

export const infoCopy: Record<SeoLocale, Record<InfoPage, PageCopy>> = {
  en: {
    about: {
      intro: "SudokuStudio is a free place to play Sudoku and learn how to explain your next move.",
      sections: [
        ["One square at a time", "Start with the daily puzzle. If a square looks impossible, mark the digits that still fit. Look along the row, down the column and inside the box. Sometimes just one candidate survives."],
        ["When you get stuck", "Paste a puzzle into the solver to explore the next step, or practice one technique at a time. Our guides pair candidate diagrams with explanations so you can try the same idea on a different grid."],
        ["How we check puzzles", "We use automated tests to check sample boards for a unique solution and compare the answers with the clues. For technique exercises we also check the proposed move. If you spot a mistake, send us the puzzle and the step where you got stuck."],
        ["Away from the screen", "Printable sheets include answers. Choose larger grids for easier reading, smaller puzzles for beginners or four puzzles per page to save paper."],
      ],
    },
    contact: {
      intro: "Use our public GitHub issue tracker to reach the people who maintain SudokuStudio. Posting requires a GitHub account.",
      sections: [
        ["Report a puzzle or hint", "Include the page, the date and difficulty of a daily puzzle, or the technique and exercise number. Tell us which square you selected, what you expected and what happened. For example, R3C5 means row 3, column 5."],
        ["Report a site problem", "For a broken button, printing issue or accessibility problem, include the page address without query parameters, your browser and the steps to reproduce it. You can also ask general questions about privacy."],
        ["Keep personal details private", "Anyone can read a public issue. Leave out names, email addresses, passwords, payment details and other personal information. Crop any screenshots before sharing. Children should ask an adult to contact us."],
      ],
    },
    privacy: {
      intro: "You can play, practice and print without signing in. Analytics is on by default on regular pages and can be turned off at any time.",
      sections: [
        ["On this device", "We use browser storage to remember your daily board, notes, time, hints and cookie choice. These stay in this browser until cleared or replaced. Clearing site data removes saved progress and resets your choice. This version removes the previous local profile when you revisit."],
        ["Delivering the site", "Our hosting provider, Vercel, processes requests such as your IP address, browser details, requested URL and time to deliver pages, generate downloads and help diagnose errors. A puzzle you enter in the solver is processed in your browser."],
        ["Google Analytics", "Google Analytics is on by default on regular pages to measure visits, device information and interactions such as starting an exercise or using a hint. It is never loaded on kids' pages or in the admin area. If you turn analytics off under Cookie settings in the footer, we stop future measurement in this browser and clear its analytics cookies. Advertising storage and ad personalization remain disabled. We do not send your puzzle grid as an analytics event."],
        ["Advertising", "This version verifies the site with Google AdSense but does not request ads. If ads are enabled in future, Google and other providers may read or set cookies or use IP addresses, identifiers and web beacons to deliver and measure ads. Where permitted, advertising cookies can personalize ads based on visits to this and other sites. You can manage personalization in Google’s ad settings."],
        ["Children and contact", "Parents and teachers can download worksheets without sharing a child’s details. We do not ask children to submit personal information. Feedback sent through GitHub is public and subject to GitHub’s privacy practices. Please use the contact page for general privacy questions and avoid posting personal data."],
      ],
    },
    terms: {
      intro: "These terms cover the games, interactive lessons, solver and printable puzzles on SudokuStudio.",
      sections: [
        ["Playing and printing", "You may play for free and print SudokuStudio worksheets for personal use or for your class. Keep any source credit on the sheets. Please ask before selling or republishing a collection."],
        ["Fair use of the service", "Use puzzles you have permission to share. Avoid automated requests that interfere with other players, attempts to bypass access controls and misleading copies of the site."],
        ["Progress and accuracy", "Daily progress is saved locally when your browser allows it. We cannot restore it after you clear site data or switch devices. If an answer or explanation seems wrong, please report it so we can check it."],
        ["Changes and questions", "Features and these terms may change. We will update this page when the terms change. External services have their own terms. Nothing here limits rights you have under applicable law."],
      ],
    },
  },
  zh: {
    about: {
      intro: "在 SudokuStudio，你可以免费玩数独，也可以练习说清楚下一步为什么成立。",
      sections: [
        ["从一格开始", "试试每日数独。遇到没有把握的空格，先记下可能的数字，再看同行、同列和同宫里已有的数字。有时排除之后，只剩下一个答案。"],
        ["卡住时怎么练", "把题目放进解题器，查看下一步的推理。也可以挑一种技巧单独练习，对照教程里的候选数示例，再回到自己的题目里试一试。"],
        ["我们怎样检查题目", "我们用自动化测试抽查棋盘是否有唯一解，核对答案与给定数是否一致。技巧练习还会校验指定的推理步骤。如果发现错误，请告诉我们题目和出错的那一步。"],
        ["在纸上练习", "打印题附有答案。可以选大字版、适合入门的小棋盘，或每页四题的节纸版。"],
      ],
    },
    contact: {
      intro: "你可以通过项目的公开 GitHub Issues 联系 SudokuStudio 维护者。发布反馈需要 GitHub 账号。",
      sections: [
        ["题目或提示有误", "请写明所在页面、每日题的日期和难度，或训练模块和题号。告诉我们选中了哪一格、预期答案以及实际结果。例如 R3C5 表示第 3 行第 5 列。"],
        ["页面或打印问题", "请提供去掉查询参数的页面地址、浏览器名称和复现步骤。也欢迎提出无障碍使用建议或一般隐私问题。"],
        ["保护个人信息", "任何人都能阅读公开反馈。请勿填写姓名、邮箱、密码、付款信息或其他个人资料，截图前请遮挡隐私。儿童请由家长或老师代为联系。"],
      ],
    },
    privacy: {
      intro: "玩数独、做练习和打印都无需登录。常规页面默认启用访问统计，你可以随时在页脚关闭。",
      sections: [
        ["本机存储", "浏览器会保存每日棋盘、笔记、计时、提示次数和 Cookie 偏好，直至清除或覆盖。清除本站数据会同时移除进度并重置偏好。再次访问时，此版本会移除旧版本保存在本机的个人资料。"],
        ["网站运行", "托管服务商 Vercel 会处理 IP 地址、浏览器信息、请求网址和时间，用于提供网页、生成下载文件和排查故障。你输入解题器的棋盘在浏览器内处理。"],
        ["Google Analytics 统计", "常规页面默认启用 Google Analytics，用于统计访问、设备信息、开始练习或使用提示等操作，帮助我们改进网站。儿童页面和后台区域不会加载统计脚本。你随时可以在页脚的 Cookie 设置中关闭统计，关闭后这个浏览器不再进行后续统计，并会清理其统计 Cookie。广告存储与个性化始终保持关闭。我们不会把棋盘内容作为统计事件发送。"],
        ["广告", "此版本仅用 Google AdSense 验证站点，不请求广告。将来如启用广告，Google 和其他供应商可能会读写 Cookie，或使用 IP 地址、标识符和网络信标投放及衡量广告。在获得许可的情况下，广告 Cookie 可根据你对本站及其他网站的访问提供个性化广告。你可以在 Google 广告设置中管理个性化选项。"],
        ["儿童与反馈", "家长和老师下载练习纸时无需提供儿童资料。我们不会要求儿童提交个人信息。通过 GitHub 发布的反馈是公开的，适用 GitHub 的隐私政策。一般隐私问题可通过联系页面提出，请勿公开个人资料。"],
      ],
    },
    terms: {
      intro: "这些条款适用于 SudokuStudio 的游戏、互动练习、解题器和可打印题目。",
      sections: [
        ["游戏与打印", "你可以免费玩数独，也可以为自己或班级打印本站练习纸。请保留已有的来源标注。出售或重新发布题集前，请先联系我们。"],
        ["合理使用", "请仅分享你有权分享的内容。请勿通过大量自动请求干扰他人使用、绕过访问限制，或制作误导他人的仿冒网站。"],
        ["进度与准确性", "浏览器允许时，每日进度会保存在本机。清除数据或更换设备后，我们无法恢复进度。如果答案或解释有误，欢迎反馈，我们会核对。"],
        ["更新与问题", "功能与条款可能调整，条款有变更时我们会更新本页。外部服务适用其各自的条款。本条款不限制适用法律赋予你的权利。"],
      ],
    },
  },
  es: {
    about: {
      intro: "SudokuStudio es un lugar gratuito para jugar al sudoku y aprender a explicar cada jugada.",
      sections: [
        ["Una casilla a la vez", "Empieza con el sudoku diario. Anota los candidatos de una casilla y descarta las cifras que ya aparecen en su fila, columna y bloque. A veces solo queda una."],
        ["Si te atascas", "Pega el tablero en el solucionador para estudiar el paso siguiente o practica una técnica concreta. Las guías incluyen ejemplos con candidatos que puedes aplicar a otras cuadrículas."],
        ["Cómo revisamos los ejercicios", "Usamos pruebas automáticas para comprobar que los tableros de muestra tengan una solución única y que las respuestas respeten las pistas. También revisamos las deducciones de los ejercicios. Si encuentras un error, indícanos en qué paso ocurrió."],
        ["En papel", "Las hojas imprimibles incluyen respuestas. Elige letra grande, cuadrículas pequeñas para principiantes o cuatro sudokus por página para ahorrar papel."],
      ],
    },
    contact: {
      intro: "Puedes contactar con quienes mantienen SudokuStudio mediante las incidencias públicas del proyecto en GitHub. Para publicar necesitas una cuenta de GitHub.",
      sections: [
        ["Un error en el tablero o la pista", "Indica la página, la fecha y la dificultad del sudoku diario, o la técnica y el número del ejercicio. Describe la casilla, el resultado esperado y lo que pasó. Por ejemplo, R3C5 indica la fila 3 y la columna 5."],
        ["Un problema con el sitio", "Incluye la dirección de la página sin parámetros, el navegador y los pasos para reproducir el problema. También puedes enviar sugerencias de accesibilidad y preguntas generales sobre privacidad."],
        ["Cuida tu privacidad", "Cualquiera puede leer una incidencia pública. Omite nombres, correos, contraseñas, datos de pago y cualquier otro dato personal. Recorta las capturas antes de compartirlas. Los menores deben pedir ayuda a un adulto."],
      ],
    },
    privacy: {
      intro: "Puedes jugar, practicar e imprimir sin iniciar sesión. Las estadísticas están activadas por defecto en las páginas normales y puedes desactivarlas cuando quieras.",
      sections: [
        ["En este dispositivo", "El navegador guarda el tablero diario, las notas, el tiempo, las pistas y tu elección de cookies hasta que se borren o se reemplacen. Borrar los datos del sitio elimina el progreso y restablece tu elección. Esta versión elimina el antiguo perfil local cuando vuelves al sitio."],
        ["Funcionamiento del sitio", "Nuestro proveedor de alojamiento, Vercel, procesa la dirección IP, datos del navegador, la URL solicitada y la hora para servir páginas, generar descargas y diagnosticar errores. El solucionador procesa el tablero en tu navegador."],
        ["Google Analytics", "Google Analytics está activado por defecto en las páginas normales para medir visitas, datos del dispositivo y acciones como iniciar un ejercicio o pedir una pista. Nunca se carga en páginas infantiles ni en el área de administración. Si desactivas las estadísticas en la configuración de cookies al pie de página, dejamos de medir en este navegador y borramos sus cookies de analítica. El almacenamiento y la personalización de anuncios permanecen desactivados. No enviamos la cuadrícula como evento."],
        ["Publicidad", "Esta versión utiliza Google AdSense para verificar el sitio sin solicitar anuncios. Si activamos publicidad, Google y otros proveedores podrán leer o guardar cookies y usar direcciones IP, identificadores o balizas web para mostrar y medir anuncios. Cuando esté permitido, las cookies publicitarias podrán personalizar anuncios según tus visitas a este y otros sitios. Puedes gestionar la personalización en los ajustes de Google."],
        ["Menores y contacto", "Las familias y docentes pueden descargar hojas sin facilitar datos de menores. No pedimos datos personales a los niños. Las incidencias de GitHub son públicas y se rigen por su política de privacidad. Para consultas generales, usa la página de contacto sin publicar datos personales."],
      ],
    },
    terms: {
      intro: "Estas condiciones se aplican a los juegos, las lecciones, el solucionador y las hojas imprimibles de SudokuStudio.",
      sections: [
        ["Jugar e imprimir", "Puedes jugar gratis e imprimir hojas de SudokuStudio para uso personal o en clase. Conserva la atribución que aparezca en ellas. Consúltanos antes de vender o volver a publicar una colección."],
        ["Uso responsable", "Comparte solo contenido que tengas permiso para compartir. Evita las solicitudes automáticas que afecten a otros jugadores, la evasión de controles de acceso y las copias engañosas del sitio."],
        ["Progreso y exactitud", "Si el navegador lo permite, el progreso diario se guarda en el dispositivo. No podemos recuperarlo al borrar los datos o cambiar de dispositivo. Si detectas un error en una respuesta o explicación, avísanos para revisarlo."],
        ["Cambios y consultas", "Las funciones y las condiciones pueden cambiar. Actualizaremos esta página cuando cambien las condiciones. Los servicios externos tienen sus propias normas. Se respetan los derechos que te otorga la ley aplicable."],
      ],
    },
  },
}
