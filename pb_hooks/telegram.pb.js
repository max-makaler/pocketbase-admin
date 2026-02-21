onModelAfterCreate((e) => {
    if (e.model.tableName() === "applications") { // applications - это коллекция с заявками
        const botToken = $os.getenv("TG_TOKEN");
        const chatId = $os.getenv("TG_CHAT_ID");

        if (!botToken || !chatId) {
            console.log("Ошибка: Переменные TG_TOKEN или TG_CHAT_ID не настроены");
            return;
        }

        const name = e.model.get("name");
        const email = e.model.get("email");

        const message = `🚀 Новая заявка!\n👤 Имя: ${name}\n📧 Email: ${email}`;

        $http.send({
            url: `https://api.telegram.org/bot${botToken}/sendMessage`,
            method: "POST",
            body: JSON.stringify({
                chat_id: chatId,
                text: message,
                parse_mode: "HTML"
            }),
            headers: { "Content-Type": "application/json" }
        });
    }
}, "applications"); // applications - это коллекция с заявками