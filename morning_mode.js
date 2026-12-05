/**
 * 晨间唤醒（系统级 · 智流开源脚本示例）
 * 功能：恢复响铃 + 调亮屏幕 + 恢复音量，适合起床后执行。
 * 权限：无额外权限。
 * 适配：Android 10+。
 */
device.setRingerMode(2);          // 恢复正常响铃
device.setBrightness(150);        // 亮度 0-255，按需调整
device.setMusicVolume(10);        // 媒体音量
device.setNotificationVolume(10); // 通知音量
toast("晨间模式已就绪，祝你今天顺利");
