/**
 * 会议模式（系统级 · 智流开源脚本示例）
 * 功能：设定 X 分钟后自动静音，到点自动恢复。适合会议、上课、午休。
 * 用法：运行后输入分钟数。
 * 权限：无额外权限。
 * 适配：Android 10+。
 */
let minutes = parseInt(dialogs.rawInput("会议时长（分钟）", "60")) || 60;

device.setRingerMode(0);          // 立即静音
toast("已静音 " + minutes + " 分钟，到点自动恢复");

sleep(minutes * 60 * 1000);       // 等待指定时长

device.setRingerMode(2);          // 到点恢复响铃
toast("会议模式结束，已恢复响铃");
