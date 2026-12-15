const skinsData = [
    {
        id: 1,
        weapon: "AK-47",
        name: "Asiimov",
        wear: "FT",
        float: 0.2145,
        priceUAH: 1550,
        discount: "-18%",
        rarity: "rarity-covert",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5lpKKqPrxN7LEmyVQ7MEpiLuSrYmnjQO3-UdsZGHyd4_Bd1RvNQ7T_FDrw-_ng5Pu75iY1zI97bhLsvQz"
    },
    {
        id: 2,
        weapon: "AWP",
        name: "Neo-Noir",
        wear: "FN",
        float: 0.0412,
        priceUAH: 1890,
        discount: "-22%",
        rarity: "rarity-covert",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJF-dKxmomZqPv9NLPF2DoAvJBy2rrH9NSh2wDi_RVkZm-hI9fAdwQ6Z1qB-FG-x-fng5Pu75iY17W38_6R"
    },
    {
        id: 3,
        weapon: "Karambit",
        name: "Fade",
        wear: "FN",
        float: 0.0108,
        priceUAH: 84500,
        discount: "-12%",
        rarity: "rarity-contraband",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpovbSsLQJf2PLacDBA5ciJlY20k_jkI7fUhFRB4MRij7r--YXygED6_RBpZ2H7I4OXcwE3Y1yG-1K6wO-6g5O8vZ-az3J9-n51-L6-h4k"
    },
    {
        id: 4,
        weapon: "M4A1-S",
        name: "Printstream",
        wear: "MW",
        float: 0.0981,
        priceUAH: 6700,
        discount: "-15%",
        rarity: "rarity-covert",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpou-6kejhz2v_Nfz5H_uO1gb-Gw_alDLbUlWNQ5sV1g_zMyoD0mlOx5UVrN2H6d4eQdgJsaF_W_gW9x-bmgp646p_Lm3JhuXMn4X_D30vgtE6vG64"
    },
    {
        id: 5,
        weapon: "Desert Eagle",
        name: "Blaze",
        wear: "FN",
        float: 0.0089,
        priceUAH: 28400,
        discount: "-9%",
        rarity: "rarity-restricted",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposr-kLAtl7PLZTjlH7du6kb-HnvD8J_XVkjoFuMYiiLqUrNTwjQ"
    },
    {
        id: 6,
        weapon: "USP-S",
        name: "Kill Confirmed",
        wear: "FT",
        float: 0.2890,
        priceUAH: 2450,
        discount: "-25%",
        rarity: "rarity-covert",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpoo6m1FBRp3_bGcjhQ09-jq5WYh8j_OrfdqWdY781lxOrH9tyl2wfk_EVrYmz1cY-VcwFsM1CEq1K9k-vth5G4vZ7Ky3M1vSMl4XfD30vg23V_7-c"
    },
    {
        id: 7,
        weapon: "Glock-18",
        name: "Water Elemental",
        wear: "MW",
        float: 0.1120,
        priceUAH: 410,
        discount: "-30%",
        rarity: "rarity-classified",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposbaqKAxf0Ob3djFN79fnzL-cluX5MrfUmm5D8dB-j_r--YXygED6qRBrMjygIteceg9rZAnRqFTvl-vngcK_tJ_IznJn7HQg4CzD30vgeR7J8u8"
    },
    {
        id: 8,
        weapon: "AWP",
        name: "Asiimov",
        wear: "FT",
        float: 0.2510,
        priceUAH: 5100,
        discount: "-14%",
        rarity: "rarity-covert",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJF-dKxmomZqPv9NLPF2DoAvJBy2rrH9NSh2wDi_RVkZm-hI9fAdwQ6Z1qB-FG-x-fng5Pu75iY17W38_6R"
    }
];

let userInventory = [
    {
        invId: 501,
        weapon: "AK-47",
        name: "Redline",
        wear: "FT",
        float: 0.1840,
        priceUAH: 950,
        rarity: "rarity-classified",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5lpKKqPrxN7LEmyVQ7MEpiLuSrYmnjQO3-UdsZGHyd4_Bd1RvNQ7T_FDrw-_ng5Pu75iY1zI97bhLsvQz"
    },
    {
        invId: 502,
        weapon: "M4A4",
        name: "The Emperor",
        wear: "MW",
        float: 0.0892,
        priceUAH: 2150,
        rarity: "rarity-covert",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpou-6kejhz2v_Nfz5H_uO1gb-Gw_alDLbUlWNQ5sV1g_zMyoD0mlOx5UVrN2H6d4eQdgJsaF_W_gW9x-bmgp646p_Lm3JhuXMn4X_D30vgtE6vG64"
    },
    {
        invId: 503,
        weapon: "AWP",
        name: "Hyper Beast",
        wear: "FT",
        float: 0.2410,
        priceUAH: 1420,
        rarity: "rarity-covert",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJF-dKxmomZqPv9NLPF2DoAvJBy2rrH9NSh2wDi_RVkZm-hI9fAdwQ6Z1qB-FG-x-fng5Pu75iY17W38_6R"
    },
    {
        invId: 504,
        weapon: "USP-S",
        name: "Cortex",
        wear: "FN",
        float: 0.0321,
        priceUAH: 480,
        rarity: "rarity-classified",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpoo6m1FBRp3_bGcjhQ09-jq5WYh8j_OrfdqWdY781lxOrH9tyl2wfk_EVrYmz1cY-VcwFsM1CEq1K9k-vth5G4vZ7Ky3M1vSMl4XfD30vg23V_7-c"
    },
    {
        invId: 505,
        weapon: "Desert Eagle",
        name: "Printstream",
        wear: "MW",
        float: 0.1105,
        priceUAH: 2680,
        rarity: "rarity-covert",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposr-kLAtl7PLZTjlH7du6kb-HnvD8J_XVkjoFuMYiiLqUrNTwjQ"
    },
    {
        invId: 506,
        weapon: "Glock-18",
        name: "Vogue",
        wear: "FN",
        float: 0.0214,
        priceUAH: 390,
        rarity: "rarity-classified",
        img: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposbaqKAxf0Ob3djFN79fnzL-cluX5MrfUmm5D8dB-j_r--YXygED6qRBrMjygIteceg9rZAnRqFTvl-vngcK_tJ_IznJn7HQg4CzD30vgeR7J8u8"
    }
];

let transactionsData = [
    {
        id: 101,
        type: "deposit",
        titleUk: "Поповнення (Monobank)",
        titleRu: "Пополнение (Monobank)",
        titleEn: "Deposit (Monobank)",
        date: "11.12.2026, 09:42",
        amountUAH: 5000,
        isPlus: true
    },
    {
        id: 102,
        type: "buy",
        titleUk: "Купівля скінів (1 шт.)",
        titleRu: "Покупка скинов (1 шт.)",
        titleEn: "Skins purchase (1 pcs)",
        date: "10.12.2026, 18:15",
        amountUAH: 1250,
        isPlus: false,
        items: [
            { weapon: "AK-47", name: "Redline", wear: "FT", priceUAH: 1250 }
        ]
    },
    {
        id: 103,
        type: "sell",
        titleUk: "Продаж скінів на баланс (1 шт.)",
        titleRu: "Продажа скинов на баланс (1 шт.)",
        titleEn: "Skins sold to balance (1 pcs)",
        date: "08.12.2026, 14:20",
        amountUAH: 980,
        isPlus: true,
        items: [
            { weapon: "AWP", name: "Atheris", wear: "MW", priceUAH: 980 }
        ]
    },
    {
        id: 104,
        type: "ref",
        titleUk: "Реферальний бонус",
        titleRu: "Реферальный бонус",
        titleEn: "Referral bonus",
        date: "05.12.2026, 21:05",
        amountUAH: 470,
        isPlus: true
    }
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
        payout_balance_sub: "Миттєво +15% бонус",
        payout_card: "💳 На картку UA",
        label_card_number: "Номер банківської картки",
        selected_items: "Вибрано предметів:",
        base_skins_price: "Вартість скінів:",
        sell_bonus_label: "Бонус за поповнення (+15%):",
        btn_sell_now: "Продати скіни миттєво",
        select_skins_first: "Оберіть хоча б один скін для продажу!",
        enter_card_first: "Введіть номер банківської картки!",
        sell_success_balance: "Скіни продано! На баланс зараховано",
        sell_success_card: "Скіни продано! Виплату на картку відправлено:",
        inventory_empty: "У вашому інвентарі немає доступних скінів",
        inventory_refreshed: "Інвентар Steam оновлено",
        coming_soon: "Розділ у розробці"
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
        payout_balance_sub: "Мгновенно +15% бонус",
        payout_card: "💳 На карту UA",
        label_card_number: "Номер банковской карты",
        selected_items: "Выбрано предметов:",
        base_skins_price: "Стоимость скинов:",
        sell_bonus_label: "Бонус за пополнение (+15%):",
        btn_sell_now: "Продать скины мгновенно",
        select_skins_first: "Выберите хотя бы один скин для продажи!",
        enter_card_first: "Введите номер банковской карты!",
        sell_success_balance: "Скины проданы! На баланс зачислено",
        sell_success_card: "Скины проданы! Выплата на карту отправлена:",
        inventory_empty: "В вашем инвентаре нет доступных скинов",
        inventory_refreshed: "Инвентарь Steam обновлён",
        coming_soon: "Раздел в разработке"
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
        payout_balance_sub: "Instant +15% bonus",
        payout_card: "💳 Bank Card",
        label_card_number: "Bank Card Number",
        selected_items: "Items selected:",
        base_skins_price: "Skins value:",
        sell_bonus_label: "Deposit bonus (+15%):",
        btn_sell_now: "Sell Skins Instantly",
        select_skins_first: "Select at least one skin to sell!",
        enter_card_first: "Enter your bank card number!",
        sell_success_balance: "Skins sold! Credited to balance:",
        sell_success_card: "Skins sold! Payout sent to card:",
        inventory_empty: "No available skins in your inventory",
        inventory_refreshed: "Steam inventory refreshed",
        coming_soon: "Section in development"
    }
};

const currencyConfig = {
    UAH: { symbol: "₴", rate: 1, presets: [200, 500, 1000, 2500], defaultDeposit: 1000 },
    USD: { symbol: "$", rate: 0.024, presets: [10, 25, 50, 100], defaultDeposit: 25 },
    EUR: { symbol: "€", rate: 0.022, presets: [10, 25, 50, 100], defaultDeposit: 25 }
};

let currentLang = "uk";
let currentCurrency = "UAH";
let balanceUAH = 6200;
let currentBonusPercent = 0.05;
let currentSkinsList = [...skinsData];
let cart = [];

let selectedInventoryIds = new Set();
let sellPayoutType = "balance";
let currentInventoryList = [...userInventory];

let userState = {
    isLoggedIn: false,
    username: "SteamUser_UA",
    email: "steam_linked@fox-skins.ua",
    tradeUrl: "https://steamcommunity.com/tradeoffer/new/?partner=19482710&token=xK9pLm2Q",
    boughtCount: 14,
    boughtSumUAH: 18450,
    soldCount: 9,
    soldSumUAH: 11200,
    refEarnedUAH: 1480
};

function switchPage(page) {
    const buyPage = document.getElementById('buyPage');
    const sellPage = document.getElementById('sellPage');
    const navBuy = document.getElementById('navBuy');
    const navSell = document.getElementById('navSell');

    if (page === 'sell') {
        buyPage.style.display = 'none';
        sellPage.style.display = 'grid';
        navBuy.classList.remove('active');
        navSell.classList.add('active');
        renderInventory(currentInventoryList);
        updateSellSummary();
    } else {
        sellPage.style.display = 'none';
        buyPage.style.display = 'grid';
        navSell.classList.remove('active');
        navBuy.classList.add('active');
        renderSkins(currentSkinsList);
    }
}

function goToSellWithSkins() {
    closeDepositModal();
    switchPage('sell');
    selectPayoutMethod(document.querySelector('.payout-tab'), 'balance');
}

function showToast(message, type = "success") {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === "error" ? "❌" : (type === "info" ? "ℹ️" : "✅");
    toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = "toastOut 0.25s ease-in forwards";
        setTimeout(() => toast.remove(), 250);
    }, 3200);
}

function applyFiltersToast() {
    showToast(translations[currentLang].filters_applied, "info");
}

function formatMoney(amountInUAH, showDecimals = false) {
    const cfg = currencyConfig[currentCurrency];
    const converted = amountInUAH * cfg.rate;
    const formatted = converted.toLocaleString('uk-UA', {
        minimumFractionDigits: showDecimals ? 2 : (currentCurrency === 'UAH' ? 0 : 2),
        maximumFractionDigits: showDecimals ? 2 : (currentCurrency === 'UAH' ? 0 : 2)
    });
    return currentCurrency === 'UAH' ? `${formatted} ${cfg.symbol}` : `${cfg.symbol}${formatted}`;
}

function updateBalanceDisplay() {
    document.getElementById('userBalance').innerText = formatMoney(balanceUAH, true);
}

function createSkinCardHTML(item, options = {}) {
    const {
        mode = 'buy',
        isSelected = false,
        btnText = '',
        onClickAttr = ''
    } = options;

    const floatPercent = Math.min(item.float * 100, 100);
    const priceFormatted = formatMoney(item.priceUAH, false);

    const topRightBadge = mode === 'buy'
        ? `<span class="discount-badge">${item.discount}</span>`
        : `<span class="select-check-badge">${isSelected ? '✓' : ''}</span>`;

    const buyButton = mode === 'buy'
        ? `<button class="btn-buy" onclick="addToCart(${item.id})">${btnText}</button>`
        : '';

    const cardClass = isSelected ? 'skin-card selected-for-sell' : 'skin-card';
    const cardClick = mode === 'sell' ? `onclick="${onClickAttr}" style="cursor: pointer;"` : '';

    return `
        <div class="${cardClass}" ${cardClick}>
            <div class="rarity-bar ${item.rarity}"></div>
            <div class="card-top">
                <span>${item.wear}</span>
                ${topRightBadge}
            </div>
            <div class="skin-img-wrapper">
                <img src="${item.img}" alt="${item.name}" onerror="this.src='https://placehold.co/200x120/1A2130/8B95A7?text=CS2+Skin'">
            </div>
            <div>
                <div class="skin-weapon">${item.weapon}</div>
                <div class="skin-name" title="${item.name}">${item.name}</div>
                <div class="float-bar-container">
                    <div class="float-text">
                        <span>Float</span>
                        <span>${item.float}</span>
                    </div>
                    <div class="float-bar">
                        <div class="float-pointer" style="left: ${floatPercent}%;"></div>
                    </div>
                </div>
                <div class="card-bottom">
                    <div class="skin-price">${priceFormatted}</div>
                    ${buyButton}
                </div>
            </div>
        </div>
    `;
}

function renderInventory(data) {
    const grid = document.getElementById('inventoryGrid');
    const dict = translations[currentLang];
    document.getElementById('inventoryCountBadge').innerText = userInventory.length;

    if (data.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">${dict.inventory_empty}</div>`;
        return;
    }

    grid.innerHTML = data.map(item => createSkinCardHTML(item, {
        mode: 'sell',
        isSelected: selectedInventoryIds.has(item.invId),
        onClickAttr: `toggleInventoryItem(${item.invId})`
    })).join('');
}

function toggleInventoryItem(invId) {
    if (selectedInventoryIds.has(invId)) {
        selectedInventoryIds.delete(invId);
    } else {
        selectedInventoryIds.add(invId);
    }
    renderInventory(currentInventoryList);
    updateSellSummary();
}

function selectAllInventory() {
    if (selectedInventoryIds.size === currentInventoryList.length) {
        selectedInventoryIds.clear();
    } else {
        currentInventoryList.forEach(item => selectedInventoryIds.add(item.invId));
    }
    renderInventory(currentInventoryList);
    updateSellSummary();
}

function filterInventory() {
    const query = document.getElementById('sellSearchInput').value.toLowerCase();
    currentInventoryList = userInventory.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.weapon.toLowerCase().includes(query)
    );
    renderInventory(currentInventoryList);
}

function refreshInventory() {
    currentInventoryList = [...userInventory];
    renderInventory(currentInventoryList);
    showToast(translations[currentLang].inventory_refreshed, "info");
}

function selectPayoutMethod(tabEl, type) {
    document.querySelectorAll('.payout-tab').forEach(t => t.classList.remove('active'));
    if (tabEl) tabEl.classList.add('active');
    sellPayoutType = type;

    document.getElementById('sellCardGroup').style.display = type === 'card' ? 'block' : 'none';
    document.getElementById('sellBonusLine').style.display = type === 'balance' ? 'flex' : 'none';
    updateSellSummary();
}

function updateSellSummary() {
    const selectedItems = userInventory.filter(item => selectedInventoryIds.has(item.invId));
    const listContainer = document.getElementById('selectedSellList');
    document.getElementById('selectedSellCount').innerText = selectedItems.length;
    listContainer.innerHTML = '';

    let baseUAH = 0;

    selectedItems.forEach(item => {
        baseUAH += item.priceUAH;
        listContainer.innerHTML += `
            <div class="selected-mini-item">
                <span>${item.weapon} | ${item.name} (${item.wear})</span>
                <span class="selected-mini-price">${formatMoney(item.priceUAH, false)}</span>
            </div>
        `;
    });

    const bonusUAH = sellPayoutType === 'balance' ? Math.round(baseUAH * 0.15) : 0;
    const finalUAH = baseUAH + bonusUAH;

    document.getElementById('sellBaseTotal').innerText = formatMoney(baseUAH, false);
    document.getElementById('sellBonusTotal').innerText = `+${formatMoney(bonusUAH, false)}`;
    document.getElementById('sellFinalTotal').innerText = formatMoney(finalUAH, false);
}

function confirmSellSkins() {
    const dict = translations[currentLang];

    if (!userState.isLoggedIn) {
        openProfileSection('auth');
        showToast(dict.auth_required, "info");
        return;
    }

    if (selectedInventoryIds.size === 0) {
        showToast(dict.select_skins_first, "error");
        return;
    }

    if (sellPayoutType === 'card') {
        const cardDigits = document.getElementById('sellCardInput').value.replace(/\D/g, '');
        if (cardDigits.length !== 16) {
            showToast(dict.enter_card_first, "error");
            return;
        }
    }

    const soldItems = userInventory.filter(item => selectedInventoryIds.has(item.invId));
    const baseUAH = soldItems.reduce((sum, item) => sum + item.priceUAH, 0);
    const bonusUAH = sellPayoutType === 'balance' ? Math.round(baseUAH * 0.15) : 0;
    const finalUAH = baseUAH + bonusUAH;

    userState.soldCount += soldItems.length;
    userState.soldSumUAH += finalUAH;

    if (sellPayoutType === 'balance') {
        balanceUAH += finalUAH;
        updateBalanceDisplay();
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString('uk-UA') + ', ' + now.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
    const isCardPayout = sellPayoutType === 'card';
    transactionsData.unshift({
        id: Date.now(),
        type: isCardPayout ? "sell_card" : "sell",
        titleUk: isCardPayout
            ? `Продаж скінів на картку (${soldItems.length} шт.)`
            : `Продаж скінів на баланс (${soldItems.length} шт.)`,
        titleRu: isCardPayout
            ? `Продажа скинов на карту (${soldItems.length} шт.)`
            : `Продажа скинов на баланс (${soldItems.length} шт.)`,
        titleEn: isCardPayout
            ? `Skins sold to card (${soldItems.length} pcs)`
            : `Skins sold to balance (${soldItems.length} pcs)`,
        date: dateStr,
        amountUAH: finalUAH,
        isPlus: true,
        items: soldItems.map(item => ({
            weapon: item.weapon,
            name: item.name,
            wear: item.wear,
            priceUAH: item.priceUAH
        }))
    });

    userInventory = userInventory.filter(item => !selectedInventoryIds.has(item.invId));
    selectedInventoryIds.clear();
    currentInventoryList = [...userInventory];

    renderInventory(currentInventoryList);
    updateSellSummary();

    const msg = sellPayoutType === 'balance'
        ? `${dict.sell_success_balance} ${formatMoney(finalUAH, false)}`
        : `${dict.sell_success_card} ${formatMoney(finalUAH, false)}`;
    showToast(msg, "success");
}

function toggleProfileMenu(event) {
    event.stopPropagation();
    document.getElementById('profileDropdown').classList.toggle('open');
}

document.addEventListener('click', (event) => {
    const dropdown = document.getElementById('profileDropdown');
    const btn = document.getElementById('profileBurgerBtn');
    if (dropdown && btn && !dropdown.contains(event.target) && !btn.contains(event.target)) {
        dropdown.classList.remove('open');
    }
});

function updateUserUI() {
    const guestBtn = document.getElementById('guestAuthBtn');
    const profileWrapper = document.getElementById('profileMenuWrapper');
    const balanceBox = document.getElementById('userBalance');
    const depositBtn = document.getElementById('headerDepositBtn');

    if (userState.isLoggedIn) {
        guestBtn.style.display = "none";
        profileWrapper.style.display = "block";
        balanceBox.style.display = "block";
        depositBtn.style.display = "inline-block";

        document.getElementById('headerUsername').innerText = userState.username;
        document.getElementById('dropdownName').innerText = userState.username;
        document.getElementById('dropdownEmail').innerText = userState.email;
    } else {
        guestBtn.style.display = "flex";
        profileWrapper.style.display = "none";
        balanceBox.style.display = "none";
        depositBtn.style.display = "none";
        document.getElementById('profileDropdown').classList.remove('open');
    }
}

function openProfileSection(section) {
    document.getElementById('profileDropdown').classList.remove('open');
    const dict = translations[currentLang];

    document.getElementById('sectionProfile').style.display = 'none';
    document.getElementById('sectionTransactions').style.display = 'none';
    document.getElementById('sectionReferrals').style.display = 'none';
    document.getElementById('sectionAuth').style.display = 'none';

    const titleEl = document.getElementById('profileModalTitle');

    if (section === 'profile') {
        titleEl.innerText = dict.menu_profile;
        document.getElementById('sectionProfile').style.display = 'block';
        renderProfileStats();
    } else if (section === 'transactions') {
        titleEl.innerText = dict.menu_history;
        document.getElementById('sectionTransactions').style.display = 'block';
        renderTransactions();
    } else if (section === 'referrals') {
        titleEl.innerText = dict.menu_referrals;
        document.getElementById('sectionReferrals').style.display = 'block';
        document.getElementById('refEarnedSum').innerText = formatMoney(userState.refEarnedUAH, false);
    } else if (section === 'auth') {
        titleEl.innerText = dict.btn_register_guest;
        document.getElementById('sectionAuth').style.display = 'block';
    }

    document.getElementById('profileModal').classList.add('open');
}

function closeProfileModal() {
    document.getElementById('profileModal').classList.remove('open');
}

function renderProfileStats() {
    document.getElementById('statBoughtCount').innerText = userState.boughtCount;
    document.getElementById('statBoughtSum').innerText = formatMoney(userState.boughtSumUAH, false);
    document.getElementById('statSoldCount').innerText = userState.soldCount;
    document.getElementById('statSoldSum').innerText = formatMoney(userState.soldSumUAH, false);
    document.getElementById('statTotalCount').innerText = userState.boughtCount + userState.soldCount;
    document.getElementById('statTotalSum').innerText = formatMoney(userState.boughtSumUAH + userState.soldSumUAH, false);
    document.getElementById('tradeUrlInput').value = userState.tradeUrl;
    document.getElementById('profileEmailInput').value = userState.email;
}

function saveProfileSettings() {
    const newTrade = document.getElementById('tradeUrlInput').value.trim();
    const newEmail = document.getElementById('profileEmailInput').value.trim();
    if (newTrade) userState.tradeUrl = newTrade;
    if (newEmail) userState.email = newEmail;
    updateUserUI();
    showToast(translations[currentLang].settings_saved, "success");
}

function toggleTxDetails(txId) {
    const card = document.getElementById(`tx-card-${txId}`);
    if (card) {
        card.classList.toggle('open');
    }
}

function renderTransactions() {
    const list = document.getElementById('transactionsList');
    const dict = translations[currentLang];
    list.innerHTML = '';

    transactionsData.forEach(tx => {
        const title = currentLang === 'uk' ? tx.titleUk : (currentLang === 'ru' ? tx.titleRu : tx.titleEn);
        let icon = '🎁';
        if (tx.type === 'deposit' || tx.type === 'sell_card') {
            icon = '💳';
        } else if (tx.type === 'buy') {
            icon = '🛒';
        } else if (tx.type === 'sell') {
            icon = '💰';
        }
        const sign = tx.isPlus ? '+' : '-';
        const cls = tx.isPlus ? 'plus' : 'minus';
        const hasItems = Array.isArray(tx.items) && tx.items.length > 0;

        const itemsHtml = hasItems
            ? `<div class="tx-details">
                ${tx.items.map(item => `
                    <div class="tx-skin-item">
                        <div>
                            <span>${item.weapon} | ${item.name}</span>
                            <span class="tx-skin-wear">(${item.wear})</span>
                        </div>
                        <span class="tx-skin-price">${formatMoney(item.priceUAH, false)}</span>
                    </div>
                `).join('')}
               </div>`
            : '';

        list.innerHTML += `
            <div class="tx-card ${hasItems ? 'has-items' : ''}" id="tx-card-${tx.id}" ${hasItems ? `onclick="toggleTxDetails(${tx.id})"` : ''}>
                <div class="tx-row">
                    <div class="tx-left">
                        <div class="tx-icon">${icon}</div>
                        <div>
                            <div class="tx-title">${title}</div>
                            <div class="tx-date">${tx.date}</div>
                        </div>
                    </div>
                    <div class="tx-right">
                        <div>
                            <div class="tx-amount ${cls}">${sign}${formatMoney(tx.amountUAH, false)}</div>
                            <div class="tx-status">${dict.tx_completed}</div>
                        </div>
                        ${hasItems ? '<span class="tx-arrow">▼</span>' : ''}
                    </div>
                </div>
                ${itemsHtml}
            </div>
        `;
    });
}

function copyRefLink() {
    const input = document.getElementById('refLinkInput');
    input.select();
    navigator.clipboard.writeText(input.value);
    showToast(translations[currentLang].ref_copied, "info");
}

function loginViaSteam() {
    userState.isLoggedIn = true;
    updateUserUI();
    updateBalanceDisplay();
    closeProfileModal();
    showToast(translations[currentLang].login_success, "success");
}

function logoutAccount() {
    userState.isLoggedIn = false;
    updateUserUI();
    showToast(translations[currentLang].logged_out, "info");
}

function changeLanguage() {
    currentLang = document.getElementById('langSelect').value;
    const dict = translations[currentLang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.innerText = dict[key];
    });

    document.getElementById('searchInput').placeholder = dict.search_placeholder;
    document.getElementById('sellSearchInput').placeholder = dict.sell_search_placeholder;
    document.getElementById('priceFrom').placeholder = dict.price_from;
    document.getElementById('priceTo').placeholder = dict.price_to;
    updateUserUI();
    updateDepositLabels();
    renderSkins(currentSkinsList);
    renderInventory(currentInventoryList);
    updateSellSummary();
    renderCart();
}

function changeCurrency() {
    currentCurrency = document.getElementById('currencySelect').value;
    const cfg = currencyConfig[currentCurrency];

    document.getElementById('depositAmount').value = cfg.defaultDeposit;
    updateBalanceDisplay();
    updateDepositLabels();
    renderQuickAmounts();
    calculateTotal();
    renderSkins(currentSkinsList);
    renderInventory(currentInventoryList);
    updateSellSummary();
    renderCart();
    renderProfileStats();
    renderTransactions();
    document.getElementById('refEarnedSum').innerText = formatMoney(userState.refEarnedUAH, false);
}

function updateDepositLabels() {
    const dict = translations[currentLang];
    const cfg = currencyConfig[currentCurrency];
    document.getElementById('depositLabel').innerText = `${dict.deposit_label} (${cfg.symbol})`;
}

function renderQuickAmounts() {
    const cfg = currencyConfig[currentCurrency];
    const container = document.getElementById('quickAmounts');
    container.innerHTML = '';

    cfg.presets.forEach(val => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.innerText = currentCurrency === 'UAH' ? `+${val} ₴` : `+${cfg.symbol}${val}`;
        btn.onclick = () => setAmount(val);
        container.appendChild(btn);
    });
}

function renderSkins(data) {
    const grid = document.getElementById('skinsGrid');
    const dict = translations[currentLang];
    grid.innerHTML = data.map(skin => createSkinCardHTML(skin, {
        mode: 'buy',
        btnText: dict.btn_buy
    })).join('');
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

function updateCartCounter() {
    document.getElementById('cartCount').innerText = cart.length;
    document.getElementById('cartDrawerCount').innerText = cart.length;
}

function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const dict = translations[currentLang];
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = `<div class="cart-empty">${dict.cart_empty}</div>`;
        document.getElementById('cartTotalPrice').innerText = formatMoney(0, false);
        return;
    }

    let totalUAH = 0;

    cart.forEach(item => {
        totalUAH += item.priceUAH;
        const row = `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}" onerror="this.src='https://placehold.co/64x48/1A2130/8B95A7?text=CS2'">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.weapon} | ${item.name}</div>
                    <div class="cart-item-meta">${item.wear} • Float: ${item.float}</div>
                    <div class="cart-item-price">${formatMoney(item.priceUAH, false)}</div>
                </div>
                <button class="cart-remove-btn" onclick="removeFromCart(${item.cartItemId})">🗑</button>
            </div>
        `;
        container.innerHTML += row;
    });

    document.getElementById('cartTotalPrice').innerText = formatMoney(totalUAH, false);
}

function checkoutCart() {
    const dict = translations[currentLang];
    if (cart.length === 0) return;

    if (!userState.isLoggedIn) {
        closeCartModal();
        openProfileSection('auth');
        showToast(dict.auth_required, "info");
        return;
    }

    const totalUAH = cart.reduce((sum, item) => sum + item.priceUAH, 0);

    if (balanceUAH < totalUAH) {
        showToast(dict.not_enough_funds, "error");
        return;
    }

    const boughtItems = cart.map(item => ({
        weapon: item.weapon,
        name: item.name,
        wear: item.wear,
        priceUAH: item.priceUAH
    }));
    const boughtCount = boughtItems.length;
    balanceUAH -= totalUAH;
    userState.boughtCount += boughtCount;
    userState.boughtSumUAH += totalUAH;

    const now = new Date();
    const dateStr = now.toLocaleDateString('uk-UA') + ', ' + now.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
    transactionsData.unshift({
        id: Date.now(),
        type: "buy",
        titleUk: `Купівля скінів (${boughtCount} шт.)`,
        titleRu: `Покупка скинов (${boughtCount} шт.)`,
        titleEn: `Skins purchase (${boughtCount} pcs)`,
        date: dateStr,
        amountUAH: totalUAH,
        isPlus: false,
        items: boughtItems
    });

    updateBalanceDisplay();
    clearCart();
    closeCartModal();
    showToast(dict.purchase_success, "success");
}

function openCartModal() {
    renderCart();
    document.getElementById('cartModal').classList.add('open');
}

function closeCartModal() {
    document.getElementById('cartModal').classList.remove('open');
}

function filterSkins() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    currentSkinsList = skinsData.filter(s => 
        s.name.toLowerCase().includes(query) || 
        s.weapon.toLowerCase().includes(query)
    );
    sortSkins(false);
}

function sortSkins(refilter = true) {
    const sortType = document.getElementById('sortSelect').value;
    if (refilter) {
        const query = document.getElementById('searchInput').value.toLowerCase();
        currentSkinsList = skinsData.filter(s => 
            s.name.toLowerCase().includes(query) || 
            s.weapon.toLowerCase().includes(query)
        );
    }

    if (sortType === 'price-asc') {
        currentSkinsList.sort((a, b) => a.priceUAH - b.priceUAH);
    } else if (sortType === 'price-desc') {
        currentSkinsList.sort((a, b) => b.priceUAH - a.priceUAH);
    }
    renderSkins(currentSkinsList);
}

function openDepositModal() {
    document.getElementById('depositModal').classList.add('open');
    renderQuickAmounts();
    updateDepositLabels();
    calculateTotal();
}

function closeDepositModal() {
    document.getElementById('depositModal').classList.remove('open');
}

function closeModalOnBg(event, modalId) {
    if (event.target.id === modalId) {
        document.getElementById(modalId).classList.remove('open');
    }
}

function selectMethod(cardElement, bonusPercent) {
    document.querySelectorAll('.method-card').forEach(c => c.classList.remove('active'));
    cardElement.classList.add('active');
    currentBonusPercent = bonusPercent;
    calculateTotal();
}

function setAmount(amount) {
    document.getElementById('depositAmount').value = amount;
    calculateTotal();
}

function calculateTotal() {
    const dict = translations[currentLang];
    const cfg = currencyConfig[currentCurrency];
    const amount = Number(document.getElementById('depositAmount').value) || 0;
    const bonus = Number((amount * currentBonusPercent).toFixed(currentCurrency === 'UAH' ? 0 : 2));
    const totalReceive = Number((amount + bonus).toFixed(currentCurrency === 'UAH' ? 0 : 2));

    const formatRaw = (val) => currentCurrency === 'UAH'
        ? `${val.toLocaleString('uk-UA')} ${cfg.symbol}`
        : `${cfg.symbol}${val.toLocaleString('uk-UA')}`;

    document.getElementById('payTotal').innerText = formatRaw(amount);
    document.getElementById('receiveTotal').innerText = formatRaw(totalReceive);

    const banner = document.getElementById('bonusBanner');
    if (currentBonusPercent > 0) {
        banner.style.display = 'block';
        banner.innerHTML = `${dict.bonus_text} +${Math.round(currentBonusPercent * 100)}%: <strong>+${formatRaw(bonus)}</strong> ${dict.on_balance}`;
    } else {
        banner.style.display = 'none';
    }
}

function processDeposit() {
    const cfg = currencyConfig[currentCurrency];
    const dict = translations[currentLang];
    const amount = Number(document.getElementById('depositAmount').value) || 0;
    if (amount <= 0) return;

    const bonus = amount * currentBonusPercent;
    const totalInSelectedCurrency = amount + bonus;
    const addedUAH = totalInSelectedCurrency / cfg.rate;
    balanceUAH += addedUAH;

    const now = new Date();
    const dateStr = now.toLocaleDateString('uk-UA') + ', ' + now.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
    transactionsData.unshift({
        id: Date.now(),
        type: "deposit",
        titleUk: "Поповнення балансу",
        titleRu: "Пополнение баланса",
        titleEn: "Balance deposit",
        date: dateStr,
        amountUAH: addedUAH,
        isPlus: true
    });

    updateBalanceDisplay();
    closeDepositModal();
    showToast(`${dict.balance_topped} ${formatMoney(addedUAH, true)}`, "success");
}

document.getElementById('sellCardInput').addEventListener('input', function (e) {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 16);
    e.target.value = digitsOnly.replace(/(\d{4})(?=\d)/g, '$1 ');
});

updateBalanceDisplay();
updateUserUI();
renderSkins(skinsData);
renderCart();