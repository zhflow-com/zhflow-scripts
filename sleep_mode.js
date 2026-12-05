/**
 * 睡前勿扰（系统级 · 智流开源脚本示例）
 * 功能：一键静音 + 降低屏幕亮度 + 降低音量，适合睡前执行。
 * 权限：无额外权限（系统音频与亮度控制）。
 * 适配：Android 10+；不同机型亮度范围略有差异，可自行调整数值。
 */
device.setRingerMode(0);          // 0=静音，1=震动，2=正常响铃
device.setBrightness(20);         // 亮度 0-255，按需调整
device.setMusicVolume(0);         // 媒体音量
device.setNotificationVolume(0);  // 通知音量
toast("睡前勿扰已开启，晚安");
