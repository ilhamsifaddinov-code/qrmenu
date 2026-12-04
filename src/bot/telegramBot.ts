import * as db from '../db';
import { TELEGRAM_BOT_TOKEN, WEB_APP_URL, ADMIN_ID } from '../config/env';

export { TELEGRAM_BOT_TOKEN, WEB_APP_URL, ADMIN_ID };

const TG_API = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}`;

// Send API request to Telegram
export async function callTelegramApi(method: string, body: Record<string, any>) {
  try {
    const res = await fetch(`${TG_API}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!data.ok) {
      console.error(`[Telegram API Error] ${method}:`, data);
    }
    return data;
  } catch (err) {
    console.error(`[Telegram API Network Error] ${method}:`, err);
    return null;
  }
}

// Helpers
export async function sendTelegramMessage(
  chatId: number | string,
  text: string,
  options: {
    reply_markup?: any;
    parse_mode?: string;
  } = {}
) {
  return callTelegramApi('sendMessage', {
    chat_id: chatId,
    text,
    parse_mode: options.parse_mode || 'HTML',
    reply_markup: options.reply_markup,
    disable_web_page_preview: true,
  });
}

export async function editTelegramMessage(
  chatId: number | string,
  messageId: number,
  text: string,
  options: {
    reply_markup?: any;
    parse_mode?: string;
  } = {}
) {
  return callTelegramApi('editMessageText', {
    chat_id: chatId,
    message_id: messageId,
    text,
    parse_mode: options.parse_mode || 'HTML',
    reply_markup: options.reply_markup,
    disable_web_page_preview: true,
  });
}

export async function answerCallbackQuery(
  callbackQueryId: string,
  text?: string,
  showAlert: boolean = false
) {
  return callTelegramApi('answerCallbackQuery', {
    callback_query_id: callbackQueryId,
    text,
    show_alert: showAlert,
  });
}

// Clear any previously cached bottom ReplyKeyboard (e.g. old phone-number button)
async function sendKeyboardRemovalMarker(chatId: number | string): Promise<number | null> {
  try {
    const res = await callTelegramApi('sendMessage', {
      chat_id: chatId,
      text: '🍰',
      disable_notification: true,
      reply_markup: { remove_keyboard: true },
    });
    return res?.result?.message_id ?? null;
  } catch {
    return null;
  }
}

// Setup Webhook, Menu Button & Public Commands
export async function setupTelegramWebhook(baseUrl: string) {
  const cleanBase = baseUrl.replace(/\/$/, '');
  const webhookUrl = `${cleanBase}/api/telegram-webhook`;
  const webAppUrl = `${cleanBase}/?lang=qr`;

  const setHookRes = await callTelegramApi('setWebhook', {
    url: webhookUrl,
    allowed_updates: ['message', 'callback_query'],
    drop_pending_updates: false,
  });

  const setMenuRes = await callTelegramApi('setChatMenuButton', {
    menu_button: {
      type: 'web_app',
      text: 'Menyu 🍰',
      web_app: { url: webAppUrl },
    },
  });

  // Only public user-facing commands; /admin stays hidden
  const setCommandsRes = await callTelegramApi('setMyCommands', {
    commands: [
      { command: 'start', description: 'Botnı qayta iske túsiriw / Botni ishga tushirish' },
      { command: 'help', description: 'Qısqa túsinik hám járdem / Yordam' },
      { command: 'lang', description: 'Tildi saylaw / Tilni tanlash / Language' },
    ],
  });

  return {
    webhook: setHookRes,
    menuButton: setMenuRes,
    commands: setCommandsRes,
    webhookUrl,
    webAppUrl,
  };
}

// Prominent Inline Keyboard with Online Menu WebApp button (NO phone request)
function getMainInlineKeyboard(lang: string = 'qr') {
  const webAppTarget = `${WEB_APP_URL}/?lang=${lang}`;

  let openMenuLabel = '🍰 Onlayn Menyudi ashıw';
  let selectLangLabel = '🌐 Tildi saylaw';
  let helpLabel = 'ℹ️ Járdem';

  if (lang === 'uz') {
    openMenuLabel = '🍰 Onlayn Menyuni ochish';
    selectLangLabel = '🌐 Tilni tanlash';
    helpLabel = 'ℹ️ Yordam';
  } else if (lang === 'ru') {
    openMenuLabel = '🍰 Открыть онлайн-меню';
    selectLangLabel = '🌐 Сменить язык';
    helpLabel = 'ℹ️ Помощь';
  } else if (lang === 'en') {
    openMenuLabel = '🍰 Open Online Menu';
    selectLangLabel = '🌐 Language';
    helpLabel = 'ℹ️ Help';
  }

  return {
    inline_keyboard: [
      [{ text: openMenuLabel, web_app: { url: webAppTarget } }],
      [
        { text: selectLangLabel, callback_data: 'open_lang' },
        { text: helpLabel, callback_data: 'open_help' },
      ],
    ],
  };
}

// Language selector keyboard WITHOUT flags
function getLangSelectInlineKeyboard() {
  return {
    inline_keyboard: [
      [
        { text: 'Qaraqalpaqsha', callback_data: 'set_lang_qr' },
        { text: "O'zbekcha", callback_data: 'set_lang_uz' },
      ],
      [
        { text: 'Русский', callback_data: 'set_lang_ru' },
        { text: 'English', callback_data: 'set_lang_en' },
      ],
    ],
  };
}

// Localization Messages
function getStartMessage(userName: string, lang: string = 'qr') {
  if (lang === 'uz') {
    return (
      `Salom, <b>${userName}</b>! Cake Bumer botimizga xush kelibsiz! 🍰\n\n` +
      `Ushbu bot orqali kafemizning barcha shirinliklari, tortlari va qahvalarini onlayn menyudan ko'rib, tez buyurtma berishingiz mumkin.\n\n` +
      `📌 <b>Buyruqlar:</b>\n` +
      `• /start — botni qayta ishga tushiradi\n` +
      `• /help — qisqa tushuntirish va yordam beradi\n` +
      `• /lang — tilni tanlash (QR / UZ / RU / EN)\n\n` +
      `👇 <b>Onlayn menyuni ochish uchun quyidagi tugmani bosing:</b>`
    );
  } else if (lang === 'ru') {
    return (
      `Здравствуйте, <b>${userName}</b>! Добро пожаловать в наш бот Cake Bumer! 🍰\n\n` +
      `Через этот бот вы можете открыть онлайн-меню всех наших десертов, тортов и кофе и быстро оформить заказ.\n\n` +
      `📌 <b>Команды:</b>\n` +
      `• /start — перезапускает бота\n` +
      `• /help — краткая справка и помощь\n` +
      `• /lang — выбор языка (QR / UZ / RU / EN)\n\n` +
      `👇 <b>Нажмите кнопку ниже, чтобы открыть онлайн-меню:</b>`
    );
  } else if (lang === 'en') {
    return (
      `Hello, <b>${userName}</b>! Welcome to our Cake Bumer bot! 🍰\n\n` +
      `Here you can browse our full online menu of desserts, signature cakes, and coffee and place orders easily.\n\n` +
      `📌 <b>Commands:</b>\n` +
      `• /start — restarts the bot\n` +
      `• /help — gives a short guide and help\n` +
      `• /lang — change language (QR / UZ / RU / EN)\n\n` +
      `👇 <b>Tap the button below to open the online menu:</b>`
    );
  }

  // Default: Karakalpak (Qaraqalpaqsha)
  return (
    `Sálem, <b>${userName}</b>! Cake Bumer botımızǵa xosh keldińiz! 🍰\n\n` +
    `Bul bot arqalı kafemizdiń barlıq shiyrinlikleri, tortları hám kofelerin onlayn menyudan kórip, tez buyırtpa bere alasız.\n\n` +
    `📌 <b>Buyrıqlar:</b>\n` +
    `• /start — botnı qayta iske túsiredi\n` +
    `• /help — qısqa túsinik hám járdem beredi\n` +
    `• /lang — tildi saylaw (QR / UZ / RU / EN)\n\n` +
    `👇 <b>Onlayn menyudi ashıw ushın tómendegi túymeni basıń:</b>`
  );
}

function getHelpMessage(lang: string = 'qr') {
  if (lang === 'uz') {
    return (
      `ℹ️ <b>Cake Bumer boti — Qisqa tushuntirish:</b>\n\n` +
      `• <b>/start</b> — botni qayta ishga tushiradi va asosiy menyu tugmasini chiqaradi.\n` +
      `• <b>/help</b> — bot qanday ishlashi haqida qisqa ma'lumot beradi.\n` +
      `• <b>/lang</b> — interfeys tilini (Qaraqalpaqsha, O'zbekcha, Русский, English) o'zgartiradi.\n\n` +
      `🍰 <b>Onlayn Menyu</b> tugmasi orqali barcha shirinliklar narxi, tarkibi va kaloriyasini ko'rib, to'g'ridan-to'g'ri buyurtma berishingiz, ofitsiant chaqirishingiz va hisob so'rashingiz mumkin.\n\n` +
      `📍 Manzil: Nukus shahri, Cake Bumer Dessert Café.`
    );
  } else if (lang === 'ru') {
    return (
      `ℹ️ <b>Бот Cake Bumer — Краткая инструкция:</b>\n\n` +
      `• <b>/start</b> — перезапускает бота и показывает кнопку меню.\n` +
      `• <b>/help</b> — показывает краткое руководство по возможностям бота.\n` +
      `• <b>/lang</b> — смена языка (Qaraqalpaqsha, O'zbekcha, Русский, English).\n\n` +
      `🍰 Через кнопку <b>Открыть онлайн-меню</b> вы можете посмотреть десерты, оформить заказ, вызвать официанта и запросить счет.\n\n` +
      `📍 Адрес: г. Нукус, Cake Bumer Dessert Café.`
    );
  } else if (lang === 'en') {
    return (
      `ℹ️ <b>Cake Bumer Bot — Quick Guide:</b>\n\n` +
      `• <b>/start</b> — restarts the bot and shows the menu button.\n` +
      `• <b>/help</b> — gives a brief explanation of how the bot works.\n` +
      `• <b>/lang</b> — switch language (Qaraqalpaqsha, O'zbekcha, Русский, English).\n\n` +
      `🍰 Tap <b>Open Online Menu</b> below to explore desserts, place orders, call a waiter, or request your bill.\n\n` +
      `📍 Location: Nukus city, Cake Bumer Dessert Café.`
    );
  }

  // Default: Karakalpak
  return (
    `ℹ️ <b>Cake Bumer botı — Qısqa túsinik:</b>\n\n` +
    `• <b>/start</b> — botnı qayta iske túsiredi hám menyu túymesin kórsetedi.\n` +
    `• <b>/help</b> — bot qalay islewi haqqında qısqa málimleme beredi.\n` +
    `• <b>/lang</b> — bot tilin (Qaraqalpaqsha, O'zbekcha, Русский, English) ózgertedi.\n\n` +
    `🍰 <b>Onlayn Menyudi ashıw</b> túymesi arqalı barlıq shiyrinliklerdiń bahasın, quramın kórip, buyırtpa beriw, ofitsiant shaqırıw hám esap soraw múmkin.\n\n` +
    `📍 Mánzilimiz: Nókis qalası, Cake Bumer Dessert Café.`
  );
}

// MAIN UPDATE HANDLER
export async function handleTelegramUpdate(update: any) {
  if (!update) return;

  try {
    // 1. Process Messages
    if (update.message) {
      const msg = update.message;
      const chatId = msg.chat?.id;
      const from = msg.from;
      if (!chatId || !from) return;

      const userId = from.id;
      const rawName = from.username
        ? `@${from.username}`
        : [from.first_name, from.last_name].filter(Boolean).join(' ') || 'Miyhman';

      // Escape HTML special characters for safe bold display
      const safeName = rawName
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      // Retrieve user lang (Default to Karakalpak 'qr' on first visit)
      const existingUser = await db.getTelegramUser(userId);
      const userLang = existingUser?.lang || 'qr';

      const text = (msg.text || '').trim();

      // Handle /admin Command (Hidden from regular users)
      if (text === '/admin' || text.startsWith('/admin ')) {
        if (ADMIN_ID && String(userId) === String(ADMIN_ID)) {
          const adminUrl = `${WEB_APP_URL}/?admin=true&lang=${userLang}`;
          const adminText =
            userLang === 'qr'
              ? `👑 <b>Admin Paneli — Cake Bumer</b>\n\n` +
                `Sálem, <b>${safeName}</b>! Siz sistem administratorısız.\n` +
                `Tómendegi túyme arqalı Admin Panelge kirip, barlıq buyırtpalar, ofitsiant shaqırıwları, stollar QR-kodları, statistika hám menyudi basqara alasız.\n\n` +
                `👇 Admin paneldi ashıw ushın tómendegi túymeni basıń:`
              : userLang === 'ru'
              ? `👑 <b>Панель администратора — Cake Bumer</b>\n\n` +
                `Здравствуйте, <b>${safeName}</b>! Вы являетесь администратором системы.\n` +
                `По кнопке ниже вы можете перейти в панель управления и управлять заказами, вызовами официанта, столами, статистикой и меню десертов.\n\n` +
                `👇 Нажмите кнопку ниже, чтобы открыть панель администратора:`
              : userLang === 'en'
              ? `👑 <b>Admin Panel — Cake Bumer</b>\n\n` +
                `Hello, <b>${safeName}</b>! You are a system administrator.\n` +
                `Tap below to open the Admin Panel and manage orders, waiter calls, tables, statistics, and menu items.\n\n` +
                `👇 Tap below to open Admin Panel:`
              : `👑 <b>Admin Paneli — Cake Bumer</b>\n\n` +
                `Salom, <b>${safeName}</b>! Siz tizim administratorisiz.\n` +
                `Quyidagi tugma orqali Admin Panelga kirib, barcha buyurtmalar, ofitsiant chaqiruvlari, stollar QR-kodlari, statistika va menyuni boshqarishingiz mumkin.\n\n` +
                `👇 Admin panelni ochish uchun quyidagi tugmani bosing:`;

          await sendTelegramMessage(chatId, adminText, {
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text:
                      userLang === 'qr'
                        ? '👑 Admin Paneldi ashıw'
                        : userLang === 'ru'
                        ? '👑 Открыть админ-панель'
                        : userLang === 'en'
                        ? '👑 Open Admin Panel'
                        : '👑 Admin Panelni ochish',
                    web_app: { url: adminUrl },
                  },
                ],
              ],
            },
          });
          return;
        }
        // If NOT admin ID: seamlessly fall through to /start behavior!
      }

      // Handle /start (or non-admin fallback for /admin)
      if (text.startsWith('/start') || text.startsWith('/admin') || msg.contact) {
        const welcomeText = getStartMessage(safeName, userLang);
        const clearMsgId = await sendKeyboardRemovalMarker(chatId);

        await Promise.all([
          clearMsgId
            ? callTelegramApi('deleteMessage', { chat_id: chatId, message_id: clearMsgId })
            : Promise.resolve(),
          sendTelegramMessage(chatId, welcomeText, {
            reply_markup: getMainInlineKeyboard(userLang),
          }),
          db.saveTelegramUser({
            id: userId,
            first_name: from.first_name,
            last_name: from.last_name,
            username: from.username,
            lang: userLang,
          }),
        ]);
        return;
      }

      // Handle /help
      if (
        text.startsWith('/help') ||
        text.includes('Yordam') ||
        text.includes('Járdem') ||
        text.includes('Помощь') ||
        text.includes('Help')
      ) {
        const helpText = getHelpMessage(userLang);
        await sendTelegramMessage(chatId, helpText, {
          reply_markup: getMainInlineKeyboard(userLang),
        });
        return;
      }

      // Handle /lang
      if (
        text.startsWith('/lang') ||
        text.includes('Tilni tanlash') ||
        text.includes('Tildi saylaw') ||
        text.includes('Сменить язык') ||
        text.includes('Select Language') ||
        text.includes('Til')
      ) {
        await sendTelegramMessage(
          chatId,
          `🌐 <b>Tildi saylań / Tilni tanlang / Выберите язык / Select language:</b>`,
          {
            reply_markup: getLangSelectInlineKeyboard(),
          }
        );
        return;
      }

      // Any other text message -> Send strictly 1 welcome message with prominent Online Menu button
      const fallbackPrompt = getStartMessage(safeName, userLang);
      await sendTelegramMessage(chatId, fallbackPrompt, {
        reply_markup: getMainInlineKeyboard(userLang),
      });
      return;
    }

    // 2. Process Callback Queries
    if (update.callback_query) {
      const cb = update.callback_query;
      const cbId = cb.id;
      const data = cb.data || '';
      const chatId = cb.message?.chat?.id;
      const messageId = cb.message?.message_id;
      const from = cb.from;

      if (!chatId || !from) {
        await answerCallbackQuery(cbId);
        return;
      }

      const rawName = from.username
        ? `@${from.username}`
        : [from.first_name, from.last_name].filter(Boolean).join(' ') || 'Miyhman';
      const safeName = rawName
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      const existingUser = await db.getTelegramUser(from.id);
      const userLang = existingUser?.lang || 'qr';

      if (data === 'open_lang') {
        await Promise.all([
          answerCallbackQuery(cbId),
          sendTelegramMessage(
            chatId,
            `🌐 <b>Tildi saylań / Tilni tanlang / Выберите язык / Select language:</b>`,
            {
              reply_markup: getLangSelectInlineKeyboard(),
            }
          ),
        ]);
        return;
      }

      if (data === 'open_help') {
        const helpText = getHelpMessage(userLang);
        await Promise.all([
          answerCallbackQuery(cbId),
          sendTelegramMessage(chatId, helpText, {
            reply_markup: getMainInlineKeyboard(userLang),
          }),
        ]);
        return;
      }

      // Set specific language
      if (data.startsWith('set_lang_')) {
        const newLang = data.replace('set_lang_', '');

        let ack = 'Til tabıslı ózgertildi!';
        if (newLang === 'uz') ack = "Til muvaffaqiyatli o'zgartirildi!";
        else if (newLang === 'ru') ack = 'Язык успешно изменен!';
        else if (newLang === 'en') ack = 'Language changed successfully!';

        const startMsg = getStartMessage(safeName, newLang);

        const updateAction = messageId
          ? editTelegramMessage(chatId, messageId, `✅ ${ack}\n\n${startMsg}`, {
              reply_markup: getMainInlineKeyboard(newLang),
            })
          : sendTelegramMessage(chatId, `✅ ${ack}\n\n${startMsg}`, {
              reply_markup: getMainInlineKeyboard(newLang),
            });

        await Promise.all([
          answerCallbackQuery(cbId, ack, false),
          updateAction,
          db.saveTelegramUser({
            id: from.id,
            first_name: from.first_name,
            last_name: from.last_name,
            username: from.username,
            lang: newLang,
          }),
        ]);
        return;
      }

      await answerCallbackQuery(cbId);
    }
  } catch (err) {
    console.error('[Telegram Update Processing Error]:', err);
  }
}
