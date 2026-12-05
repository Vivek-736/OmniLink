import { z } from "zod";

export const telegramMessageInputSchema = z.object({
    chatId: z.string().min(1, "Chat ID is required"),
    message: z.string().min(1, "Message is required"),
});

export const telegramMessageOptionsSchema = telegramMessageInputSchema.extend({
    botToken: z.string().min(1, "Telegram bot token is required"),
});