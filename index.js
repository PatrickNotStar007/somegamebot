const TelegramApi = require('node-telegram-bot-api'); 
const { gameOptions, againOptions } = require("./options");
const token = '8328500233:AAFKLjIBmoa9WGkEXGes5q5bAUMCMhZ636k';

const bot = new TelegramApi(token, { polling: true });

const chats = {};

const startGame = async (chatId) => {
    await bot.sendMessage(chatId, `Я загадываю число, а ты угадываешь`);
    const randomNumber = Math.floor(Math.random() * 10);
    chats[chatId] = randomNumber;
    await bot.sendMessage(chatId, `Угадывай`, gameOptions);
}

const start = () => {

    bot.setMyCommands([
        { command: "/start", description: "Приветствие" },
        { command: "/info", description: "Вывод имени" },
        { command: "/game", description: "Игра" },
    ])

    bot.on("message", async msg => {
        const chatId = msg.chat.id;
        const text = msg.text;

        if (text === "/start") {
            await bot.sendSticker(chatId, "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/i/d188ade5-19f3-41ff-9c27-35a07980d806/d8qqm3w-662cbf93-f2d9-4ccc-a97b-eff2a58ea517.png/v1/fill/w_512,h_512/the_mask_heart___telegram_sticker_by_jinkazama84_d8qqm3w-fullview.png");
            return bot.sendMessage(chatId, "Приветствую тебя в себе");
        }

        if (text === "/info") {
            return bot.sendMessage(chatId, `Тебя зовут ${msg.from.first_name} ${msg.from.last_name}`);
        }

        if (text === "/game") {
            return startGame(chatId);
        }

        return bot.sendMessage(chatId, "Сори, я не пон");

    });

    bot.on("callback_query", async msg => {
        const data = msg.data;
        const chatId = msg.message.chat.id;

        if (data === "/again") {
            return startGame(chatId);
        }

        if (data === chats[chatId]) {
            return bot.sendMessage(chatId, `Ты угадал цифру ${chats[chatId]}`, againOptions);
        }
        else {
            return bot.sendMessage(chatId, `Ты не угадал цифру ${chats[chatId]}`, againOptions);
        }  
    });
}

start();