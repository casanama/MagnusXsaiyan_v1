"use strict";

/**
 * CAVOR — Uptime command
 * Usage: /uptime or /up
 */

function formatDuration(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;

  const parts = [];
  if (days) parts.push(days + " يوم");
  if (hours || days) parts.push(hours + " ساعة");
  if (minutes || hours || days) parts.push(minutes + " دقيقة");
  parts.push(secs + " ثانية");
  return parts.join("، ");
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "غير معروف";
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let index = 0;
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index++;
  }
  return value.toFixed(index === 0 ? 0 : 2) + " " + units[index];
}

module.exports = {
  config: {
    name: "uptime",
    aliases: ["up"],
    version: "1.0.0",
    author: "Cavor",
    countDown: 3,
    role: 0,
    category: "info",
    description: "عرض مدة تشغيل البوت وحالة الذاكرة",
    guide: {
      ar: "/uptime أو /up — عرض مدة تشغيل البوت"
    }
  },

  onStart: async function ({ message }) {
    const memory = process.memoryUsage();
    const text =
      "🟢 CAVOR — BOT ONLINE\n\n" +
      "⏱️ مدة التشغيل: " + formatDuration(process.uptime()) + "\n" +
      "🧠 الذاكرة المستخدمة: " + formatBytes(memory.heapUsed) + "\n" +
      "💾 إجمالي الذاكرة: " + formatBytes(memory.rss) + "\n" +
      "⚙️ Node.js: " + process.version;

    return message.reply(text);
  }
};
