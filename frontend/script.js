const API_URL = "http://localhost:8000";

let skinsData = [
    { id: 1, weapon: "AK-47", name: "Asiimov", wear: "FT", float: 0.2145, priceUAH: 1550, discount: "-18%", rarity: "rarity-covert", img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5lpKKqPrxN7LEmyVQ7MEpiLuSrYmnjQO3-UdsZGHyd4_Bd1RvNQ7T_FDrw-_ng5Pu75iY1zI97bhLsvQz" },
    { id: 2, weapon: "AWP", name: "Neo-Noir", wear: "FN", float: 0.0412, priceUAH: 1890, discount: "-22%", rarity: "rarity-covert", img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJF-dKxmomZqPv9NLPF2DoAvJBy2rrH9NSh2wDi_RVkZm-hI9fAdwQ6Z1qB-FG-x-fng5Pu75iY17W38_6R" },
    { id: 3, weapon: "Karambit", name: "Fade", wear: "FN", float: 0.0108, priceUAH: 84500, discount: "-12%", rarity: "rarity-contraband", img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpovbSsLQJf2PLacDBA5ciJlY20k_jkI7fUhFRB4MRij7r--YXygED6_RBpZ2H7I4OXcwE3Y1yG-1K6wO-6g5O8vZ-az3J9-n51-L6-h4k" },
    { id: 4, weapon: "M4A1-S", name: "Printstream", wear: "MW", float: 0.0981, priceUAH: 6700, discount: "-15%", rarity: "rarity-covert", img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpou-6kejhz2v_Nfz5H_uO1gb-Gw_alDLbUlWNQ5sV1g_zMyoD0mlOx5UVrN2H6d4eQdgJsaF_W_gW9x-bmgp646p_Lm3JhuXMn4X_D30vgtE6vG64" },
    { id: 5, weapon: "Desert Eagle", name: "Blaze", wear: "FN", float: 0.0089, priceUAH: 28400, discount: "-9%", rarity: "rarity-restricted", img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposr-kLAtl7PLZTjlH7du6kb-HnvD8J_XVkjoFuMYiiLqUrNTwjQ" },
    { id: 6, weapon: "USP-S", name: "Kill Confirmed", wear: "FT", float: 0.2890, priceUAH: 2450, discount: "-25%", rarity: "rarity-covert", img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpoo6m1FBRp3_bGcjhQ09-jq5WYh8j_OrfdqWdY781lxOrH9tyl2wfk_EVrYmz1cY-VcwFsM1CEq1K9k-vth5G4vZ7Ky3M1vSMl4XfD30vg23V_7-c" },
    { id: 7, weapon: "Glock-18", name: "Water Elemental", wear: "MW", float: 0.1120, priceUAH: 410, discount: "-30%", rarity: "rarity-classified", img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposbaqKAxf0Ob3djFN79fnzL-cluX5MrfUmm5D8dB-j_r--YXygED6qRBrMjygIteceg9rZAnRqFTvl-vngcK_tJ_IznJn7HQg4CzD30vgeR7J8u8" },
    { id: 8, weapon: "AWP", name: "Asiimov", wear: "FT", float: 0.2510, priceUAH: 5100, discount: "-14%", rarity: "rarity-covert", img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJF-dKxmomZqPv9NLPF2DoAvJBy2rrH9NSh2wDi_RVkZm-hI9fAdwQ6Z1qB-FG-x-fng5Pu75iY17W38_6R" }
];

let userInventory = [];

let transactionsData = [
    { id: 101, type: "deposit", titleUk: "Поповнення (Monobank)", titleRu: "Пополнение (Monobank)", titleEn: "Deposit (Monobank)", date: "11.12.2026, 09:42", amountUAH: 5000, isPlus: true },
    { id: 102, type: "buy", titleUk: "Купівля скінів (1 шт.)", titleRu: "Покупка скинов (1 шт.)", titleEn: "Skins purchase (1 pcs)", date: "10.12.2026, 18:15", amountUAH: 1250, isPlus: false, items: [{ weapon: "AK-47", name: "Redline", wear: "FT", priceUAH: 1250 }] },
    { id: 103, type: "sell", titleUk: "Продаж скінів на баланс (1 шт.)", titleRu: "Продажа скинов на баланс (1 шт.)", titleEn: "Skins sold to balance (1 pcs)", date: "08.12.2026, 14:20", amountUAH: 980, isPlus: true, items: [{ weapon: "AWP", name: "Atheris", wear: "MW", priceUAH: 980 }] },
    { id: 104, type: "ref", titleUk: "Реферальний бонус", titleRu: "Реферальный бонус", titleEn: "Referral bonus", date: "05.12.2026, 21:05", amountUAH: 470, isPlus: true }
];

const translations = {
    uk: {
        nav_buy: "Купити скіни",
        nav_sell: "Продати скіни",
        nav_trade: "Обмін",
        nav_faq: "FAQ",
        btn_deposit: "+ Поповнити",
        btn_register_guest: "Зареєструватися",
        filter_price: "Ціна",
        price_from: "Від 0",
        price_to: "До 200 000",
        filter_wear: "Якість (Знос)",
        wear_fn: "Прямо із заводу (FN)",
        wear_mw: "Трохи поношене (MW)",
        wear_ft: "Після польових (FT)",
        wear_ww: "Поношене (WW)",
        wear_bs: "Загартоване в боях (BS)",
        filter_type: "Тип зброї",
        type_knives: "Ножі",
        type_gloves: "Рукавички",
        type_rifles: "Гвинтівки",
        type_pistols: "Пістолети",
        type_sniper: "Снайперські",
        btn_apply: "Застосувати фільтри",
        search_placeholder: "🔍 Пошук за назвою скіна (наприклад, Asiimov, Fade)...",
        sort_popular: "За популярністю",
        sort_asc: "Спочатку дешевші",
        sort_desc: "Спочатку дорожчі",
        btn_buy: "Купити",
        modal_title: "Поповнення балансу",
        bonus_5: "+5% бонус",
        bonus_3: "+3% бонус",
        bonus_15: "+15% бонус",
        pay_card: "💳 Картка Visa / Mastercard",
        pay_wallet_sub: "Швидка оплата в 1 клік",
        pay_skins: "🔫 Скінами CS2",
        pay_skins_sub: "Миттєвий обмін",
        pay_crypto: "🪙 Криптовалюта",
        deposit_label: "Сума поповнення",
        to_pay: "До сплати:",
        will_receive: "Буде зараховано:",
        btn_confirm_deposit: "Поповнити баланс",
        bonus_text: "🎁 Бонус",
        on_balance: "на баланс",
        added_cart: "додано до кошика",
        cart_title: "Кошик",
        cart_empty: "Ваш кошик порожній",
        cart_total: "Разом до сплати:",
        btn_clear: "Очистити",
        btn_checkout: "Оплатити з балансу",
        not_enough_funds: "Недостатньо коштів на балансі!",
        purchase_success: "Покупку успішно оформлено! Скіни відправлено в Steam.",
        balance_topped: "Баланс поповнено на",
        filters_applied: "Фільтри застосовано",
        menu_profile: "Профіль та статистика",
        menu_history: "Історія транзакцій",
        menu_referrals: "Реферальна система",
        menu_logout: "Вийти з акаунту",
        stat_bought_count: "Куплено скінів",
        stat_sold_count: "Продано скінів",
        stat_total_turnover: "Загальний оборот",
        label_trade_url: "Steam Trade URL",
        btn_find_url: "Знайти",
        label_email: "Електронна пошта (Email)",
        btn_save_settings: "Зберегти налаштування",
        ref_banner_title: "Заробляй з кожного поповнення друзів",
        ref_banner_sub: "Запрошуй друзів за посиланням та отримуй 5% на баланс миттєво",
        ref_invited: "Запрошено друзів",
        ref_earned: "Зароблено всього",
        ref_link_label: "Ваше реферальне посилання",
        btn_copy: "Копіювати",
        steam_auth_title: "Реєстрація та вхід через Steam",
        steam_auth_desc: "Для доступу до профілю, поповнення балансу та купівлі скінів увійдіть через ваш Steam-акаунт.",
        btn_steam_login: "Увійти через Steam",
        settings_saved: "Налаштування профілю збережено",
        ref_copied: "Реферальне посилання скопійовано",
        logged_out: "Ви вийшли з акаунту",
        login_success: "Вхід в акаунт успішний! Профіль створено.",
        auth_required: "Спочатку увійдіть в акаунт через Steam!",
        tx_completed: "Виконано",
        sell_title: "Ваш інвентар Steam",
        sell_search_placeholder: "🔍 Пошук у вашому інвентарі...",
        btn_select_all: "Вибрати всі",
        sell_summary_title: "Миттєвий продаж скінів",
        payout_balance: "💰 На баланс сайту",
        payout_balance_sub: "Миттєво",
        payout_card: "💳 На картку UA",
        label_card_number: "Номер банківської картки",
        selected_items: "Вибрано предметів:",
        base_skins_price: "Вартість скінів:",
        sell_bonus_label: "Бонус за поповнення:",
        btn_sell_now: "Продати скіни миттєво",
        select_skins_first: "Оберіть хоча б один скін для продажу!",
        enter_card_first: "Введіть повний номер банківської картки (16 цифр)!",
        sell_success_balance: "Скіни продано! На баланс зараховано",
        sell_success_card: "Скіни продано! Виплату на картку відправлено:",
        inventory_empty: "У вашому інвентарі немає доступних скінів",
        inventory_refreshed: "Інвентар Steam оновлено",
        coming_soon: "Розділ у розробці",
        trade_you_offer: "Ви віддаєте",
        trade_you_receive: "Ви отримуєте",
        trade_items_short: "предм.",
        trade_select_prompt: "Оберіть скіни для обміну",
        trade_need_pay: "Доплата з балансу:",
        trade_get_change: "Решта на баланс:",
        trade_equal: "Рівноцінний обмін",
        btn_trade_now: "⇄ Обміняти скіни",
        btn_reset: "Скинути",
        trade_your_inv: "Ваш інвентар",
        trade_site_inv: "Інвентар FOX-SKINS",
        trade_user_search: "🔍 Пошук у вашому інвентарі...",
        trade_site_search: "🔍 Пошук скінів бота...",
        trade_success: "Обмін успішно виконано! Предмети відправлено в Steam.",
        trade_not_enough_balance: "Недостатньо коштів на балансі для доплати!",
        trade_empty_site: "Скінів не знайдено",
        tx_gave: "Віддали:",
        tx_received: "Отримали:"
    },
    ru: {
        nav_buy: "Купить скины",
        nav_sell: "Продать скины",
        nav_trade: "Обмен",
        nav_faq: "FAQ",
        btn_deposit: "+ Пополнить",
        btn_register_guest: "Зарегистрироваться",
        filter_price: "Цена",
        price_from: "От 0",
        price_to: "До 200 000",
        filter_wear: "Качество (Износ)",
        wear_fn: "Прямо с завода (FN)",
        wear_mw: "Немного поношенное (MW)",
        wear_ft: "После полевых (FT)",
        wear_ww: "Поношенное (WW)",
        wear_bs: "Закаленное в боях (BS)",
        filter_type: "Тип оружия",
        type_knives: "Ножи",
        type_gloves: "Перчатки",
        type_rifles: "Винтовки",
        type_pistols: "Пистолеты",
        type_sniper: "Снайперские",
        btn_apply: "Применить фильтры",
        search_placeholder: "🔍 Поиск по названию скина (например, Asiimov, Fade)...",
        sort_popular: "По популярности",
        sort_asc: "Сначала дешевле",
        sort_desc: "Сначала дороже",
        btn_buy: "Купить",
        modal_title: "Пополнение баланса",
        bonus_5: "+5% бонус",
        bonus_3: "+3% бонус",
        bonus_15: "+15% бонус",
        pay_card: "💳 Карта Visa / Mastercard",
        pay_wallet_sub: "Быстрая оплата в 1 клик",
        pay_skins: "🔫 Скинами CS2",
        pay_skins_sub: "Мгновенный обмен",
        pay_crypto: "🪙 Криптовалюта",
        deposit_label: "Сумма пополнения",
        to_pay: "К оплате:",
        will_receive: "Будет зачислено:",
        btn_confirm_deposit: "Пополнить баланс",
        bonus_text: "🎁 Бонус",
        on_balance: "на баланс",
        added_cart: "добавлен в корзину",
        cart_title: "Корзина",
        cart_empty: "Ваша корзина пуста",
        cart_total: "Итого к оплате:",
        btn_clear: "Очистить",
        btn_checkout: "Оплатить с баланса",
        not_enough_funds: "Недостаточно средств на балансе!",
        purchase_success: "Покупка успешно оформлена! Скины отправлены в Steam.",
        balance_topped: "Баланс пополнен на",
        filters_applied: "Фильтры применены",
        menu_profile: "Профиль и статистика",
        menu_history: "История транзакций",
        menu_referrals: "Реферальная система",
        menu_logout: "Выйти из аккаунта",
        stat_bought_count: "Куплено скинов",
        stat_sold_count: "Продано скинов",
        stat_total_turnover: "Общий оборот",
        label_trade_url: "Steam Trade URL",
        btn_find_url: "Найти",
        label_email: "Электронная почта (Email)",
        btn_save_settings: "Сохранить настройки",
        ref_banner_title: "Зарабатывай с каждого пополнения друзей",
        ref_banner_sub: "Приглашай друзей по ссылке и получай 5% на баланс мгновенно",
        ref_invited: "Приглашено друзей",
        ref_earned: "Заработано всего",
        ref_link_label: "Ваша реферальная ссылка",
        btn_copy: "Копировать",
        steam_auth_title: "Регистрация и вход через Steam",
        steam_auth_desc: "Для доступа к профилю, пополнения баланса и покупки скинов войдите через ваш Steam-аккаунт.",
        btn_steam_login: "Войти через Steam",
        settings_saved: "Настройки профиля сохранены",
        ref_copied: "Реферальная ссылка скопирована",
        logged_out: "Вы вышли из аккаунта",
        login_success: "Вход в аккаунт успешен! Аккаунт создан.",
        auth_required: "Сначала войдите в аккаунт через Steam!",
        tx_completed: "Выполнено",
        sell_title: "Ваш инвентарь Steam",
        sell_search_placeholder: "🔍 Поиск в вашем инвентаре...",
        btn_select_all: "Выбрать все",
        sell_summary_title: "Мгновенная продажа скинов",
        payout_balance: "💰 На баланс сайта",
        payout_balance_sub: "Мгновенно",
        payout_card: "💳 На карту UA",
        label_card_number: "Номер банковской карты",
        selected_items: "Выбрано предметов:",
        base_skins_price: "Стоимость скинов:",
        sell_bonus_label: "Бонус за пополнение:",
        btn_sell_now: "Продать скины мгновенно",
        select_skins_first: "Выберите хотя бы один скин для продажи!",
        enter_card_first: "Введите полный номер банковской карты (16 цифр)!",
        sell_success_balance: "Скины проданы! На баланс зачислено",
        sell_success_card: "Скины проданы! Выплата на карту отправлена:",
        inventory_empty: "В вашем инвентаре нет доступных скинов",
        inventory_refreshed: "Инвентарь Steam обновлён",
        coming_soon: "Раздел в разработке",
        trade_you_offer: "Вы отдаёте",
        trade_you_receive: "Вы получаете",
        trade_items_short: "предм.",
        trade_select_prompt: "Выберите скины для обмена",
        trade_need_pay: "Доплата с баланса:",
        trade_get_change: "Сдача на баланс:",
        trade_equal: "Равноценный обмен",
        btn_trade_now: "⇄ Обменять скины",
        btn_reset: "Сбросить",
        trade_your_inv: "Ваш инвентарь",
        trade_site_inv: "Инвентарь FOX-SKINS",
        trade_user_search: "🔍 Поиск в вашем инвентаре...",
        trade_site_search: "🔍 Поиск скинов бота...",
        trade_success: "Обмен успешно выполнен! Предметы отправлены в Steam.",
        trade_not_enough_balance: "Недостаточно средств на балансе для доплаты!",
        trade_empty_site: "Скины не найдены",
        tx_gave: "Отдали:",
        tx_received: "Получили:"
    },
    en: {
        nav_buy: "Buy Skins",
        nav_sell: "Sell Skins",
        nav_trade: "Trade",
        nav_faq: "FAQ",
        btn_deposit: "+ Deposit",
        btn_register_guest: "Register",
        filter_price: "Price",
        price_from: "From 0",
        price_to: "To 5 000",
        filter_wear: "Exterior (Wear)",
        wear_fn: "Factory New (FN)",
        wear_mw: "Minimal Wear (MW)",
        wear_ft: "Field-Tested (FT)",
        wear_ww: "Well-Worn (WW)",
        wear_bs: "Battle-Scarred (BS)",
        filter_type: "Weapon Type",
        type_knives: "Knives",
        type_gloves: "Gloves",
        type_rifles: "Rifles",
        type_pistols: "Pistols",
        type_sniper: "Sniper Rifles",
        btn_apply: "Apply Filters",
        search_placeholder: "🔍 Search by skin name (e.g. Asiimov, Fade)...",
        sort_popular: "Most Popular",
        sort_asc: "Price: Low to High",
        sort_desc: "Price: High to Low",
        btn_buy: "Buy",
        modal_title: "Deposit Funds",
        bonus_5: "+5% bonus",
        bonus_3: "+3% bonus",
        bonus_15: "+15% bonus",
        pay_card: "💳 Visa / Mastercard",
        pay_wallet_sub: "Instant 1-click checkout",
        pay_skins: "🔫 CS2 Skins",
        pay_skins_sub: "Instant skin trade",
        pay_crypto: "🪙 Cryptocurrency",
        deposit_label: "Deposit amount",
        to_pay: "To pay:",
        will_receive: "You receive:",
        btn_confirm_deposit: "Deposit Funds",
        bonus_text: "🎁 Bonus",
        on_balance: "to balance",
        added_cart: "added to cart",
        cart_title: "Cart",
        cart_empty: "Your cart is empty",
        cart_total: "Total:",
        btn_clear: "Clear",
        btn_checkout: "Pay with balance",
        not_enough_funds: "Insufficient balance!",
        purchase_success: "Purchase complete! Trade offer sent to Steam.",
        balance_topped: "Balance topped up by",
        filters_applied: "Filters applied",
        menu_profile: "Profile & Stats",
        menu_history: "Transaction History",
        menu_referrals: "Referral Program",
        menu_logout: "Log Out",
        stat_bought_count: "Skins Bought",
        stat_sold_count: "Skins Sold",
        stat_total_turnover: "Total Volume",
        label_trade_url: "Steam Trade URL",
        btn_find_url: "Find URL",
        label_email: "Email Address",
        btn_save_settings: "Save Settings",
        ref_banner_title: "Earn from every friend's deposit",
        ref_banner_sub: "Invite friends with your link and get 5% credited instantly",
        ref_invited: "Friends Invited",
        ref_earned: "Total Earned",
        ref_link_label: "Your Referral Link",
        btn_copy: "Copy",
        steam_auth_title: "Register & Sign in with Steam",
        steam_auth_desc: "Sign in with your Steam account in one click to access your profile, balance, and skin trading.",
        btn_steam_login: "Sign in through Steam",
        settings_saved: "Profile settings saved",
        ref_copied: "Referral link copied",
        logged_out: "You have logged out",
        login_success: "Login successful! Your account is ready.",
        auth_required: "Please sign in with Steam first!",
        tx_completed: "Completed",
        sell_title: "Your Steam Inventory",
        sell_search_placeholder: "🔍 Search your inventory...",
        btn_select_all: "Select All",
        sell_summary_title: "Instant Skin Sale",
        payout_balance: "💰 Site Balance",
        payout_balance_sub: "Instant",
        payout_card: "💳 Bank Card",
        label_card_number: "Bank Card Number",
        selected_items: "Items selected:",
        base_skins_price: "Skins value:",
        sell_bonus_label: "Deposit bonus:",
        btn_sell_now: "Sell Skins Instantly",
        select_skins_first: "Select at least one skin to sell!",
        enter_card_first: "Enter a full 16-digit bank card number!",
        sell_success_balance: "Skins sold! Credited to balance:",
        sell_success_card: "Skins sold! Payout sent to card:",
        inventory_empty: "No available skins in your inventory",
        inventory_refreshed: "Steam inventory refreshed",
        coming_soon: "Section in development",
        trade_you_offer: "You offer",
        trade_you_receive: "You receive",
        trade_items_short: "items",
        trade_select_prompt: "Select skins to trade",
        trade_need_pay: "Balance needed:",
        trade_get_change: "Added to balance:",
        trade_equal: "Even trade",
        btn_trade_now: "⇄ Trade Skins",
        btn_reset: "Reset",
        trade_your_inv: "Your Inventory",
        trade_site_inv: "FOX-SKINS Inventory",
        trade_user_search: "🔍 Search your inventory...",
        trade_site_search: "🔍 Search bot skins...",
        trade_success: "Trade completed! Items sent to Steam.",
        trade_not_enough_balance: "Insufficient balance to cover the difference!",
        trade_empty_site: "No skins found",
        tx_gave: "Given:",
        tx_received: "Received:"
    }
};

const currencyConfig = {
    UAH: { symbol: "₴", rate: 1, presets: [200, 500, 1000, 2500], defaultDeposit: 1000 },
    USD: { symbol: "$", rate: 0.024, presets: [10, 25, 50, 100], defaultDeposit: 25 },
    EUR: { symbol: "€", rate: 0.022, presets: [10, 25, 50, 100], defaultDeposit: 25 }
};

const filterConfig = {
    buy: {
        searchId: 'searchInput',
        fromId: 'priceFrom',
        toId: 'priceTo',
        wearClass: '.buy-wear-filter',
        typeClass: '.buy-type-filter',
        sortId: 'sortSelect'
    },
    trade: {
        searchId: 'tradeSiteSearch',
        fromId: 'tradePriceFrom',
        toId: 'tradePriceTo',
        wearClass: '.trade-wear-filter',
        typeClass: '.trade-type-filter',
        sortId: 'tradeSiteSort'
    }
};

let currentLang = "uk";
let currentCurrency = "UAH";
let balanceUAH = 6200;
let currentBonusPercent = 0.05;
let currentDepositMethod = "card";
let currentSkinsList = [...skinsData];
let currentInventoryList = [...userInventory];
let cart = [];

let selectedInventoryIds = new Set();
let sellPayoutType = "balance";
let tradeOfferIds = new Set();
let tradeReceiveIds = new Set();

let userState = {
    isLoggedIn: false,
    username: "SteamUser_UA",
    avatarUrl: "",
    email: "steam_linked@fox-skins.ua",
    tradeUrl: "https://steamcommunity.com/tradeoffer/new/?partner=19482710&token=xK9pLm2Q",
    boughtCount: 14,
    boughtSumUAH: 18450,
    soldCount: 9,
    soldSumUAH: 11200,
    refEarnedUAH: 1480
};

const $ = (id) => document.getElementById(id);
const showModal = (id, open) => $(id)?.classList.toggle('open', open);
const setActiveElement = (selector, activeEl) => {
    document.querySelectorAll(selector).forEach(el => el.classList.remove('active'));
    activeEl?.classList.add('active');
};
const toggleSetItem = (set, id, onUpdate) => {
    set.has(id) ? set.delete(id) : set.add(id);
    onUpdate();
};
const formatDateTime = () => {
    const now = new Date();
    return `${now.toLocaleDateString('uk-UA')}, ${now.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' })}`;
};
const addTransaction = (tx) => transactionsData.unshift({ id: Date.now(), date: formatDateTime(), ...tx });

function requireAuth(closeModalId = null) {
    if (userState.isLoggedIn) return true;
    if (closeModalId) showModal(closeModalId, false);
    openProfileSection('auth');
    showToast(translations[currentLang].auth_required, "info");
    return false;
}

function getWeaponType(weapon) {
    const w = weapon.toLowerCase();
    if (['karambit', 'butterfly', 'm9 bayonet', 'bayonet', 'flip knife', 'gut knife', 'talon'].some(k => w.includes(k))) return 'knife';
    if (w.includes('gloves') || w.includes('wraps')) return 'gloves';
    if (['awp', 'ssg 08', 'scar-20', 'g3sg1'].some(k => w.includes(k))) return 'sniper';
    if (['usp-s', 'glock-18', 'desert eagle', 'p250', 'five-seven', 'tec-9', 'cz75', 'p2000', 'r8'].some(k => w.includes(k))) return 'pistol';
    return 'rifle';
}

function getFilteredSkins(list, config) {
    const query = ($(config.searchId)?.value || '').toLowerCase();
    const rate = currencyConfig[currentCurrency].rate;
    const fromVal = config.fromId ? $(config.fromId)?.value : '';
    const toVal = config.toId ? $(config.toId)?.value : '';
    const minPrice = fromVal !== '' ? Number(fromVal) / rate : 0;
    const maxPrice = toVal !== '' ? Number(toVal) / rate : Infinity;

    const selectedWears = config.wearClass ? [...document.querySelectorAll(`${config.wearClass}:checked`)].map(cb => cb.value) : [];
    const selectedTypes = config.typeClass ? [...document.querySelectorAll(`${config.typeClass}:checked`)].map(cb => cb.value) : [];

    const filtered = list.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(query) || item.weapon.toLowerCase().includes(query);
        const matchesPrice = item.priceUAH >= minPrice && item.priceUAH <= maxPrice;
        const matchesWear = !selectedWears.length || selectedWears.includes(item.wear);
        const matchesType = !selectedTypes.length || selectedTypes.includes(getWeaponType(item.weapon));
        return matchesSearch && matchesPrice && matchesWear && matchesType;
    });

    const sortType = config.sortId ? $(config.sortId)?.value : 'popular';
    if (sortType === 'price-asc') filtered.sort((a, b) => a.priceUAH - b.priceUAH);
    else if (sortType === 'price-desc') filtered.sort((a, b) => b.priceUAH - a.priceUAH);

    return filtered;
}

function resetFilters(config, onUpdate) {
    if (config.fromId && $(config.fromId)) $(config.fromId).value = '';
    if (config.toId && $(config.toId)) $(config.toId).value = '';
    if (config.searchId && $(config.searchId)) $(config.searchId).value = '';
    document.querySelectorAll(`${config.wearClass}, ${config.typeClass}`).forEach(cb => cb.checked = false);
    onUpdate();
}

const resetBuyFilters = () => resetFilters(filterConfig.buy, filterSkins);
const resetTradeFilters = () => resetFilters(filterConfig.trade, renderTradePage);

function transferSkins(offeredItems = [], receivedItems = []) {
    const offeredIds = new Set(offeredItems.map(i => i.invId));
    const receivedIds = new Set(receivedItems.map(i => i.id));

    userInventory = userInventory.filter(item => !offeredIds.has(item.invId));
    skinsData = skinsData.filter(skin => !receivedIds.has(skin.id));

    receivedItems.forEach((skin, idx) => {
        userInventory.unshift({
            invId: Date.now() + idx,
            weapon: skin.weapon,
            name: skin.name,
            wear: skin.wear,
            float: skin.float,
            priceUAH: Math.round(skin.priceUAH * 0.9),
            rarity: skin.rarity,
            img: skin.img
        });
    });

    offeredItems.forEach((item, idx) => {
        skinsData.push({
            id: Date.now() + 1000 + idx,
            weapon: item.weapon,
            name: item.name,
            wear: item.wear,
            float: item.float,
            priceUAH: item.priceUAH,
            discount: "-5%",
            rarity: item.rarity,
            img: item.img
        });
    });

    currentInventoryList = [...userInventory];
    currentSkinsList = [...skinsData];
}

function switchPage(page) {
    const pages = { buy: ['buyPage', 'navBuy', 'grid'], sell: ['sellPage', 'navSell', 'grid'], trade: ['tradePage', 'navTrade', 'flex'] };
    Object.entries(pages).forEach(([key, [pageId, navId, display]]) => {
        $(pageId).style.display = key === page ? display : 'none';
        $(navId).classList.toggle('active', key === page);
    });

    if (page === 'sell') {
        renderInventory(currentInventoryList);
        updateSellSummary();
    } else if (page === 'trade') {
        renderTradePage();
    } else {
        filterSkins();
    }
}

function goToSellWithSkins() {
    closeDepositModal();
    switchPage('sell');
    selectPayoutMethod(document.querySelector('.payout-tab'), 'balance');
}

function showToast(message, type = "success") {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === "error" ? "❌" : (type === "info" ? "ℹ️" : "✅");
    toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
    $('toastContainer').appendChild(toast);

    setTimeout(() => {
        toast.style.animation = "toastOut 0.25s ease-in forwards";
        setTimeout(() => toast.remove(), 250);
    }, 3200);
}

function applyFiltersToast() {
    filterSkins();
    showToast(translations[currentLang].filters_applied, "info");
}

function formatMoney(amountInUAH, showDecimals = false) {
    const cfg = currencyConfig[currentCurrency];
    const decimals = showDecimals ? 2 : (currentCurrency === 'UAH' ? 0 : 2);
    const formatted = (amountInUAH * cfg.rate).toLocaleString('uk-UA', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    return currentCurrency === 'UAH' ? `${formatted} ${cfg.symbol}` : `${cfg.symbol}${formatted}`;
}

const updateBalanceDisplay = () => $('userBalance').innerText = formatMoney(balanceUAH, true);

function createSkinCardHTML(item, { mode = 'buy', isSelected = false, btnText = '', onClickAttr = '' } = {}) {
    const selectedClasses = { sell: 'selected-for-sell', 'trade-user': 'selected-for-trade', 'trade-site': 'selected-site-trade' };
    const cardClass = `skin-card ${isSelected ? (selectedClasses[mode] || '') : ''}`.trim();
    const topRightBadge = mode === 'buy'
        ? `<span class="discount-badge">${item.discount}</span>`
        : `<span class="select-check-badge">${isSelected ? '✓' : ''}</span>`;

    return `
        <div class="${cardClass}" ${mode === 'buy' ? '' : `onclick="${onClickAttr}" style="cursor: pointer;"`}>
            <div class="rarity-bar ${item.rarity}"></div>
            <div class="card-top"><span>${item.wear}</span>${topRightBadge}</div>
            <div class="skin-img-wrapper">
                <img src="${item.img}" alt="${item.name}" onerror="this.src='https://placehold.co/200x120/1A2130/8B95A7?text=CS2+Skin'">
            </div>
            <div>
                <div class="skin-weapon">${item.weapon}</div>
                <div class="skin-name" title="${item.name}">${item.name}</div>
                <div class="float-bar-container">
                    <div class="float-text"><span>Float</span><span>${item.float}</span></div>
                    <div class="float-bar"><div class="float-pointer" style="left: ${Math.min(item.float * 100, 100)}%;"></div></div>
                </div>
                <div class="card-bottom">
                    <div class="skin-price">${formatMoney(item.priceUAH, false)}</div>
                    ${mode === 'buy' ? `<button class="btn-buy" onclick="addToCart(${item.id})">${btnText}</button>` : ''}
                </div>
            </div>
        </div>
    `;
}

function renderInventory(data) {
    $('inventoryCountBadge').innerText = userInventory.length;
    $('inventoryGrid').innerHTML = data.length
        ? data.map(item => createSkinCardHTML(item, { mode: 'sell', isSelected: selectedInventoryIds.has(item.invId), onClickAttr: `toggleInventoryItem(${item.invId})` })).join('')
        : `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">${translations[currentLang].inventory_empty}</div>`;
}

const toggleInventoryItem = (invId) => toggleSetItem(selectedInventoryIds, invId, () => {
    renderInventory(currentInventoryList);
    updateSellSummary();
});

function selectAllInventory() {
    if (selectedInventoryIds.size === currentInventoryList.length) selectedInventoryIds.clear();
    else currentInventoryList.forEach(item => selectedInventoryIds.add(item.invId));
    renderInventory(currentInventoryList);
    updateSellSummary();
}

function filterInventory() {
    currentInventoryList = getFilteredSkins(userInventory, { searchId: 'sellSearchInput' });
    renderInventory(currentInventoryList);
}

async function loadSteamInventory() {
    try {
        const res = await fetch(`${API_URL}/api/inventory`, {
            credentials: "include"
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            console.warn("Не удалось загрузить инвентарь:", err.detail || res.status);
            if (res.status === 403) {
                showToast("Инвентарь Steam скрыт. Сделайте его публичным.", "error");
            }
            return;
        }
        const data = await res.json();
        if (Array.isArray(data.items)) {
            userInventory = data.items;
            currentInventoryList = [...userInventory];
            if ($('sellPage').style.display !== 'none') renderInventory(currentInventoryList);
            if ($('tradePage').style.display !== 'none') renderTradePage();
            updateSellSummary();
        }
    } catch (e) {
        console.warn("Ошибка запроса инвентаря:", e);
    }
}

async function refreshInventory() {
    if (!requireAuth()) return;
    await loadSteamInventory();
    showToast(translations[currentLang].inventory_refreshed, "info");
}

function selectPayoutMethod(tabEl, type) {
    setActiveElement('.payout-tab', tabEl);
    sellPayoutType = type;
    $('sellCardGroup').style.display = type === 'card' ? 'block' : 'none';
    if ($('sellBonusLine')) $('sellBonusLine').style.display = 'none';
    updateSellSummary();
}

function updateSellSummary() {
    const selectedItems = userInventory.filter(item => selectedInventoryIds.has(item.invId));
    const baseUAH = selectedItems.reduce((sum, item) => sum + item.priceUAH, 0);

    $('selectedSellCount').innerText = selectedItems.length;
    $('selectedSellList').innerHTML = selectedItems.map(item => `
        <div class="selected-mini-item">
            <span>${item.weapon} | ${item.name} (${item.wear})</span>
            <span class="selected-mini-price">${formatMoney(item.priceUAH, false)}</span>
        </div>
    `).join('');

    $('sellBaseTotal').innerText = formatMoney(baseUAH, false);
    if ($('sellBonusLine')) $('sellBonusLine').style.display = 'none';
    $('sellFinalTotal').innerText = formatMoney(baseUAH, false);
}

function confirmSellSkins() {
    const dict = translations[currentLang];
    if (!requireAuth()) return;
    if (!selectedInventoryIds.size) return showToast(dict.select_skins_first, "error");
    if (sellPayoutType === 'card' && $('sellCardInput').value.replace(/\D/g, '').length !== 16) {
        return showToast(dict.enter_card_first, "error");
    }

    const soldItems = userInventory.filter(item => selectedInventoryIds.has(item.invId));
    const baseUAH = soldItems.reduce((sum, item) => sum + item.priceUAH, 0);
    const isCard = sellPayoutType === 'card';
    const finalUAH = baseUAH;

    userState.soldCount += soldItems.length;
    userState.soldSumUAH += finalUAH;
    if (!isCard) {
        balanceUAH += finalUAH;
        updateBalanceDisplay();
    }

    addTransaction({
        type: isCard ? "sell_card" : "sell",
        titleUk: `Продаж скінів на ${isCard ? 'картку' : 'баланс'} (${soldItems.length} шт.)`,
        titleRu: `Продажа скинов на ${isCard ? 'карту' : 'баланс'} (${soldItems.length} шт.)`,
        titleEn: `Skins sold to ${isCard ? 'card' : 'balance'} (${soldItems.length} pcs)`,
        amountUAH: finalUAH,
        isPlus: true,
        items: soldItems.map(({ weapon, name, wear, priceUAH }) => ({ weapon, name, wear, priceUAH }))
    });

    transferSkins(soldItems, []);
    selectedInventoryIds.clear();
    renderInventory(currentInventoryList);
    filterSkins();
    updateSellSummary();
    showToast(`${isCard ? dict.sell_success_card : dict.sell_success_balance} ${formatMoney(finalUAH, false)}`, "success");
}

function renderTradePage() {
    const dict = translations[currentLang];
    const userFiltered = getFilteredSkins(userInventory, { searchId: 'tradeUserSearch' });
    const siteFiltered = getFilteredSkins(skinsData, filterConfig.trade);

    $('tradeUserInvCount').innerText = userInventory.length;
    $('tradeSiteInvCount').innerText = siteFiltered.length;

    $('tradeUserGrid').innerHTML = userFiltered.length
        ? userFiltered.map(item => createSkinCardHTML(item, { mode: 'trade-user', isSelected: tradeOfferIds.has(item.invId), onClickAttr: `toggleTradeUserItem(${item.invId})` })).join('')
        : `<div style="grid-column: 1/-1; text-align: center; padding: 32px; color: var(--text-secondary);">${dict.inventory_empty}</div>`;

    $('tradeSiteGrid').innerHTML = siteFiltered.length
        ? siteFiltered.map(item => createSkinCardHTML(item, { mode: 'trade-site', isSelected: tradeReceiveIds.has(item.id), onClickAttr: `toggleTradeSiteItem(${item.id})` })).join('')
        : `<div style="grid-column: 1/-1; text-align: center; padding: 32px; color: var(--text-secondary);">${dict.trade_empty_site}</div>`;

    updateTradeSummary();
}

const toggleTradeUserItem = (invId) => toggleSetItem(tradeOfferIds, invId, renderTradePage);
const toggleTradeSiteItem = (id) => toggleSetItem(tradeReceiveIds, id, renderTradePage);

function clearTradeSelection() {
    tradeOfferIds.clear();
    tradeReceiveIds.clear();
    renderTradePage();
}

function updateTradeSummary() {
    const dict = translations[currentLang];
    const offered = userInventory.filter(i => tradeOfferIds.has(i.invId));
    const received = skinsData.filter(i => tradeReceiveIds.has(i.id));
    const diff = received.reduce((s, i) => s + i.priceUAH, 0) - offered.reduce((s, i) => s + i.priceUAH, 0);

    $('tradeOfferSum').innerText = formatMoney(offered.reduce((s, i) => s + i.priceUAH, 0), false);
    $('tradeOfferCount').innerText = offered.length;
    $('tradeReceiveSum').innerText = formatMoney(received.reduce((s, i) => s + i.priceUAH, 0), false);
    $('tradeReceiveCount').innerText = received.length;

    const badge = $('tradeDiffBadge');
    badge.classList.remove('need-pay', 'get-change');
    const isEmpty = !offered.length && !received.length;
    $('tradeExecBtn').disabled = isEmpty;

    if (isEmpty) {
        $('tradeDiffLabel').innerText = dict.trade_select_prompt;
        $('tradeDiffAmount').innerText = '';
    } else if (diff > 0) {
        badge.classList.add('need-pay');
        $('tradeDiffLabel').innerText = dict.trade_need_pay;
        $('tradeDiffAmount').innerText = formatMoney(diff, false);
    } else if (diff < 0) {
        badge.classList.add('get-change');
        $('tradeDiffLabel').innerText = dict.trade_get_change;
        $('tradeDiffAmount').innerText = `+${formatMoney(Math.abs(diff), false)}`;
    } else {
        $('tradeDiffLabel').innerText = dict.trade_equal;
        $('tradeDiffAmount').innerText = '';
    }
}

function executeTrade() {
    const dict = translations[currentLang];
    if (!requireAuth()) return;

    const offered = userInventory.filter(i => tradeOfferIds.has(i.invId));
    const received = skinsData.filter(i => tradeReceiveIds.has(i.id));
    if (!offered.length && !received.length) return;

    const offerSum = offered.reduce((s, i) => s + i.priceUAH, 0);
    const receiveSum = received.reduce((s, i) => s + i.priceUAH, 0);
    const diff = receiveSum - offerSum;

    if (diff > 0 && balanceUAH < diff) return showToast(dict.trade_not_enough_balance, "error");

    balanceUAH -= diff;
    userState.soldCount += offered.length;
    userState.soldSumUAH += offerSum;
    userState.boughtCount += received.length;
    userState.boughtSumUAH += receiveSum;

    const pickFields = ({ weapon, name, wear, priceUAH }) => ({ weapon, name, wear, priceUAH });
    addTransaction({
        type: "trade",
        titleUk: `Обмін (${offered.length} → ${received.length} шт.)`,
        titleRu: `Обмен (${offered.length} → ${received.length} шт.)`,
        titleEn: `Trade (${offered.length} → ${received.length} pcs)`,
        amountUAH: Math.abs(diff),
        isPlus: diff <= 0,
        offeredItems: offered.map(pickFields),
        receivedItems: received.map(pickFields)
    });

    transferSkins(offered, received);
    tradeOfferIds.clear();
    tradeReceiveIds.clear();
    updateBalanceDisplay();
    renderTradePage();
    filterSkins();
    showToast(dict.trade_success, "success");
}

function toggleProfileMenu(event) {
    event.stopPropagation();
    showModal('profileDropdown', !$('profileDropdown').classList.contains('open'));
}

document.addEventListener('click', (event) => {
    const dropdown = $('profileDropdown'), btn = $('profileBurgerBtn');
    if (dropdown && btn && !dropdown.contains(event.target) && !btn.contains(event.target)) {
        dropdown.classList.remove('open');
    }
});

function updateUserUI() {
    const logged = userState.isLoggedIn;
    $('guestAuthBtn').style.display = logged ? "none" : "flex";
    $('profileMenuWrapper').style.display = logged ? "block" : "none";
    $('userBalance').style.display = logged ? "block" : "none";
    $('headerDepositBtn').style.display = logged ? "inline-block" : "none";

    if (logged) {
        $('headerUsername').innerText = userState.username;
        $('dropdownName').innerText = userState.username;
        $('dropdownEmail').innerText = userState.email;
        const avatarEl = $('headerAvatar');
        if (avatarEl && userState.avatarUrl) {
            if (avatarEl.tagName === "IMG") {
                avatarEl.src = userState.avatarUrl;
            } else {
                avatarEl.innerHTML = `<img src="${userState.avatarUrl}" alt="" style="width:28px;height:28px;border-radius:50%;object-fit:cover;">`;
            }
        }
    } else {
        $('profileDropdown').classList.remove('open');
    }
}

function openProfileSection(section) {
    $('profileDropdown').classList.remove('open');
    const dict = translations[currentLang];
    const sections = {
        profile: ['sectionProfile', dict.menu_profile, renderProfileStats],
        transactions: ['sectionTransactions', dict.menu_history, renderTransactions],
        referrals: ['sectionReferrals', dict.menu_referrals, () => $('refEarnedSum').innerText = formatMoney(userState.refEarnedUAH, false)],
        auth: ['sectionAuth', dict.btn_register_guest, null]
    };

    Object.entries(sections).forEach(([key, [elId, title, initFn]]) => {
        $(elId).style.display = key === section ? 'block' : 'none';
        if (key === section) {
            $('profileModalTitle').innerText = title;
            initFn?.();
        }
    });
    showModal('profileModal', true);
}

const closeProfileModal = () => showModal('profileModal', false);

function renderProfileStats() {
    $('statBoughtCount').innerText = userState.boughtCount;
    $('statBoughtSum').innerText = formatMoney(userState.boughtSumUAH, false);
    $('statSoldCount').innerText = userState.soldCount;
    $('statSoldSum').innerText = formatMoney(userState.soldSumUAH, false);
    $('statTotalCount').innerText = userState.boughtCount + userState.soldCount;
    $('statTotalSum').innerText = formatMoney(userState.boughtSumUAH + userState.soldSumUAH, false);
    $('tradeUrlInput').value = userState.tradeUrl;
    $('profileEmailInput').value = userState.email;
}

async function saveProfileSettings() {
    const newTrade = $('tradeUrlInput').value.trim();
    const newEmail = $('profileEmailInput').value.trim();

    try {
        const res = await fetch(`${API_URL}/api/profile`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ email: newEmail, trade_url: newTrade })
        });

        if (res.ok) {
            userState.tradeUrl = newTrade;
            userState.email = newEmail;
            updateUserUI();
            showToast(translations[currentLang].settings_saved, "success");
        } else {
            showToast(translations[currentLang].auth_required, "error");
        }
    } catch (e) {
        console.warn("Ошибка сохранения профиля:", e);
    }
}

const toggleTxDetails = (txId) => $(`tx-card-${txId}`)?.classList.toggle('open');

function renderTxItemsList(items, isMinus = false) {
    return items.map(item => `
        <div class="tx-skin-item">
            <div><span>${item.weapon} | ${item.name}</span> <span class="tx-skin-wear">(${item.wear})</span></div>
            <span class="tx-skin-price ${isMinus ? 'minus' : ''}">${isMinus ? '-' : ''}${formatMoney(item.priceUAH, false)}</span>
        </div>
    `).join('');
}

function renderTransactions() {
    const dict = translations[currentLang];
    const txIcons = {
        deposit: '💳',
        deposit_crypto: '🪙',
        sell_card: '💳',
        buy: '🛒',
        sell: '💰',
        trade: '⇄',
        ref: '🎁'
    };

    $('transactionsList').innerHTML = transactionsData.map(tx => {
        const title = currentLang === 'uk' ? tx.titleUk : (currentLang === 'ru' ? tx.titleRu : tx.titleEn);
        const icon = txIcons[tx.type] || '🎁';
        const isTrade = tx.type === 'trade';
        const hasItems = isTrade ? (tx.offeredItems?.length || tx.receivedItems?.length) : tx.items?.length;

        let itemsHtml = '';
        if (hasItems) {
            const inner = isTrade
                ? (tx.offeredItems?.length ? `<div class="tx-group-label minus">− ${dict.tx_gave}</div>${renderTxItemsList(tx.offeredItems, true)}` : '') +
                  (tx.receivedItems?.length ? `<div class="tx-group-label plus">+ ${dict.tx_received}</div>${renderTxItemsList(tx.receivedItems, false)}` : '')
                : renderTxItemsList(tx.items);
            itemsHtml = `<div class="tx-details" onclick="event.stopPropagation()">${inner}</div>`;
        }

        return `
            <div class="tx-card ${hasItems ? 'has-items' : ''}" id="tx-card-${tx.id}" ${hasItems ? `onclick="toggleTxDetails(${tx.id})"` : ''}>
                <div class="tx-row">
                    <div class="tx-left">
                        <div class="tx-icon">${icon}</div>
                        <div><div class="tx-title">${title}</div><div class="tx-date">${tx.date}</div></div>
                    </div>
                    <div class="tx-right">
                        <div>
                            <div class="tx-amount ${tx.isPlus ? 'plus' : 'minus'}">${tx.isPlus ? '+' : '-'}${formatMoney(tx.amountUAH, false)}</div>
                            <div class="tx-status">${dict.tx_completed}</div>
                        </div>
                        ${hasItems ? '<span class="tx-arrow">▼</span>' : ''}
                    </div>
                </div>
                ${itemsHtml}
            </div>
        `;
    }).join('');
}

function copyRefLink() {
    $('refLinkInput').select();
    navigator.clipboard.writeText($('refLinkInput').value);
    showToast(translations[currentLang].ref_copied, "info");
}

function loginViaSteam() {
    window.location.href = `${API_URL}/auth/steam`;
}

async function logoutAccount() {
    try {
        await fetch(`${API_URL}/auth/logout`, {
            method: "POST",
            credentials: "include"
        });
    } catch (e) {
        console.warn("Ошибка при выходе:", e);
    }
    userState.isLoggedIn = false;
    userInventory = [];
    currentInventoryList = [];
    selectedInventoryIds.clear();
    tradeOfferIds.clear();
    updateUserUI();
    window.location.reload();
}

async function loadExchangeRates() {
    try {
        const res = await fetch(`${API_URL}/api/rates`);
        if (!res.ok) return;
        const data = await res.json();

        if (data.multipliers) {
            if (data.multipliers.USD > 0) currencyConfig.USD.rate = data.multipliers.USD;
            if (data.multipliers.EUR > 0) currencyConfig.EUR.rate = data.multipliers.EUR;
        }

        updateBalanceDisplay();
        filterSkins();
        renderInventory(currentInventoryList);
        updateSellSummary();
        renderTradePage();
        renderCart();
    } catch (e) {
        console.warn("Не удалось загрузить курсы валют с бэкенда:", e);
    }
}

async function loadCurrentUser() {
    try {
        const res = await fetch(`${API_URL}/api/me`, { credentials: "include" });
        if (!res.ok) return;
        const data = await res.json();
        if (data.isLoggedIn && data.user) {
            userState.isLoggedIn = true;
            userState.username = data.user.username;
            userState.avatarUrl = data.user.avatar_url || "";
            userState.email = data.user.email || "";
            userState.tradeUrl = data.user.trade_url || "";
            balanceUAH = Number(data.user.balance_uah) || 0;
            updateUserUI();
            updateBalanceDisplay();
            loadSteamInventory();
        }
    } catch (e) {
        console.warn("Бэкенд недоступен:", e);
    }
}

function changeLanguage() {
    currentLang = $('langSelect').value;
    const dict = translations[currentLang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.innerText = dict[key];
    });

    const placeholders = {
        searchInput: dict.search_placeholder,
        sellSearchInput: dict.sell_search_placeholder,
        tradeUserSearch: dict.trade_user_search,
        tradeSiteSearch: dict.trade_site_search,
        priceFrom: dict.price_from,
        priceTo: dict.price_to,
        tradePriceFrom: dict.price_from,
        tradePriceTo: dict.price_to
    };
    Object.entries(placeholders).forEach(([id, text]) => { if ($(id)) $(id).placeholder = text; });

    updateUserUI();
    updateDepositLabels();
    filterSkins();
    renderInventory(currentInventoryList);
    updateSellSummary();
    renderTradePage();
    renderCart();
}

function changeCurrency() {
    currentCurrency = $('currencySelect').value;
    $('depositAmount').value = currencyConfig[currentCurrency].defaultDeposit;
    updateBalanceDisplay();
    updateDepositLabels();
    renderQuickAmounts();
    calculateTotal();
    filterSkins();
    renderInventory(currentInventoryList);
    updateSellSummary();
    renderTradePage();
    renderCart();
    renderProfileStats();
    renderTransactions();
    $('refEarnedSum').innerText = formatMoney(userState.refEarnedUAH, false);
}

function renderSkins(data) {
    $('skinsGrid').innerHTML = data.map(skin => createSkinCardHTML(skin, { mode: 'buy', btnText: translations[currentLang].btn_buy })).join('');
}

function filterSkins() {
    currentSkinsList = getFilteredSkins(skinsData, filterConfig.buy);
    renderSkins(currentSkinsList);
}

const sortSkins = () => filterSkins();

function updateCartCounter() {
    $('cartCount').innerText = cart.length;
    $('cartDrawerCount').innerText = cart.length;
}

function addToCart(skinId) {
    const skin = skinsData.find(s => s.id === skinId);
    if (!skin) return;
    cart.push({ ...skin, cartItemId: Date.now() + Math.random() });
    updateCartCounter();
    renderCart();
    showToast(`${skin.weapon} | ${skin.name} ${translations[currentLang].added_cart}`);
}

function removeFromCart(cartItemId) {
    cart = cart.filter(item => item.cartItemId !== cartItemId);
    updateCartCounter();
    renderCart();
}

function clearCart() {
    cart = [];
    updateCartCounter();
    renderCart();
}

function renderCart() {
    if (!cart.length) {
        $('cartItemsContainer').innerHTML = `<div class="cart-empty">${translations[currentLang].cart_empty}</div>`;
        $('cartTotalPrice').innerText = formatMoney(0, false);
        return;
    }

    $('cartItemsContainer').innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}" onerror="this.src='https://placehold.co/64x48/1A2130/8B95A7?text=CS2'">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.weapon} | ${item.name}</div>
                <div class="cart-item-meta">${item.wear} • Float: ${item.float}</div>
                <div class="cart-item-price">${formatMoney(item.priceUAH, false)}</div>
            </div>
            <button class="cart-remove-btn" onclick="removeFromCart(${item.cartItemId})">🗑</button>
        </div>
    `).join('');
    $('cartTotalPrice').innerText = formatMoney(cart.reduce((sum, i) => sum + i.priceUAH, 0), false);
}

function checkoutCart() {
    const dict = translations[currentLang];
    if (!cart.length || !requireAuth('cartModal')) return;

    const totalUAH = cart.reduce((sum, item) => sum + item.priceUAH, 0);
    if (balanceUAH < totalUAH) return showToast(dict.not_enough_funds, "error");

    const boughtItems = cart.map(({ weapon, name, wear, priceUAH }) => ({ weapon, name, wear, priceUAH }));
    balanceUAH -= totalUAH;
    userState.boughtCount += boughtItems.length;
    userState.boughtSumUAH += totalUAH;

    addTransaction({
        type: "buy",
        titleUk: `Купівля скінів (${boughtItems.length} шт.)`,
        titleRu: `Покупка скинов (${boughtItems.length} шт.)`,
        titleEn: `Skins purchase (${boughtItems.length} pcs)`,
        amountUAH: totalUAH,
        isPlus: false,
        items: boughtItems
    });

    transferSkins([], cart);
    updateBalanceDisplay();
    clearCart();
    filterSkins();
    renderInventory(currentInventoryList);
    closeCartModal();
    showToast(dict.purchase_success, "success");
}

const openCartModal = () => { renderCart(); showModal('cartModal', true); };
const closeCartModal = () => showModal('cartModal', false);

const updateDepositLabels = () => $('depositLabel').innerText = `${translations[currentLang].deposit_label} (${currencyConfig[currentCurrency].symbol})`;

function renderQuickAmounts() {
    const cfg = currencyConfig[currentCurrency];
    $('quickAmounts').innerHTML = cfg.presets.map(val => {
        const label = currentCurrency === 'UAH' ? `+${val} ₴` : `+${cfg.symbol}${val}`;
        return `<button type="button" onclick="setAmount(${val})">${label}</button>`;
    }).join('');
}

function openDepositModal() {
    showModal('depositModal', true);
    renderQuickAmounts();
    updateDepositLabels();
    calculateTotal();
}

const closeDepositModal = () => showModal('depositModal', false);
const closeModalOnBg = (event, modalId) => { if (event.target.id === modalId) showModal(modalId, false); };

function selectMethod(cardElement, bonusPercent, method = 'card') {
    setActiveElement('.method-card', cardElement);
    currentBonusPercent = bonusPercent;
    currentDepositMethod = method;
    calculateTotal();
}

function setAmount(amount) {
    $('depositAmount').value = amount;
    calculateTotal();
}

function calculateTotal() {
    const dict = translations[currentLang];
    const cfg = currencyConfig[currentCurrency];
    const decimals = currentCurrency === 'UAH' ? 0 : 2;
    const amount = Number($('depositAmount').value) || 0;
    const bonus = Number((amount * currentBonusPercent).toFixed(decimals));
    const totalReceive = Number((amount + bonus).toFixed(decimals));
    const formatRaw = (val) => currentCurrency === 'UAH' ? `${val.toLocaleString('uk-UA')} ${cfg.symbol}` : `${cfg.symbol}${val.toLocaleString('uk-UA')}`;

    $('payTotal').innerText = formatRaw(amount);
    $('receiveTotal').innerText = formatRaw(totalReceive);

    const banner = $('bonusBanner');
    banner.style.display = currentBonusPercent > 0 ? 'block' : 'none';
    if (currentBonusPercent > 0) {
        banner.innerHTML = `${dict.bonus_text} +${Math.round(currentBonusPercent * 100)}%: <strong>+${formatRaw(bonus)}</strong> ${dict.on_balance}`;
    }
}

function processDeposit() {
    const amount = Number($('depositAmount').value) || 0;
    if (amount <= 0) return;

    const addedUAH = (amount + amount * currentBonusPercent) / currencyConfig[currentCurrency].rate;
    balanceUAH += addedUAH;

    const isCrypto = currentDepositMethod === 'crypto';
    addTransaction({
        type: isCrypto ? "deposit_crypto" : "deposit",
        titleUk: isCrypto ? "Поповнення (Криптовалюта)" : "Поповнення балансу",
        titleRu: isCrypto ? "Пополнение (Криптовалюта)" : "Пополнение баланса",
        titleEn: isCrypto ? "Deposit (Crypto)" : "Balance deposit",
        amountUAH: addedUAH,
        isPlus: true
    });

    updateBalanceDisplay();
    closeDepositModal();
    showToast(`${translations[currentLang].balance_topped} ${formatMoney(addedUAH, true)}`, "success");
}

$('sellCardInput').addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
});

async function loadRealSkinImages() {
    try {
        const res = await fetch('https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const allSkins = await res.json();

        const findImage = (weapon, name) => {
            const target = `${weapon} | ${name}`.toLowerCase();
            const match = allSkins.find(s => s.name?.replace('★ ', '').toLowerCase() === target)
                || allSkins.find(s => s.name?.toLowerCase().includes(target));
            return match ? match.image : null;
        };

        [...skinsData, ...userInventory].forEach(item => {
            const img = findImage(item.weapon, item.name);
            if (img) item.img = img;
        });

        currentSkinsList = [...skinsData];
        currentInventoryList = [...userInventory];

        filterSkins();
        if ($('sellPage').style.display !== 'none') renderInventory(currentInventoryList);
        if ($('tradePage').style.display !== 'none') renderTradePage();
        renderCart();
    } catch (e) {
        console.warn('Не удалось загрузить картинки из CSGO-API:', e);
    }
}

updateBalanceDisplay();
updateUserUI();
filterSkins();
renderCart();
loadRealSkinImages();
loadExchangeRates();
loadCurrentUser();