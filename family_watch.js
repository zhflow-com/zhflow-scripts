/**
 * 「活着」检测端（系统级 · 智流开源脚本示例）
 *
 * 用途：装进子女手机，每天定时运行一次（建议设为老人打卡时间之后，如每天 08:30）。
 * 功能：大字提醒 + 震动——「给爸妈打个电话吧」。
 * 配合被检测端（elder_heartbeat.js）使用：老人打卡只在本地记录，
 * 此脚本作为子女侧的每日例行提醒，让「每天一个电话」成为习惯。
 *
 * 权限：无额外权限。
 */
"ui";

ui.layout(
    <vertical gravity="center" padding="40">
        <text text="给爸妈打个电话吧" textSize="30sp" gravity="center" marginBottom="30" />
        <text text="他们今天的打卡记录在手机本地，打个电话听一句声音最踏实" textSize="18sp" gravity="center" marginBottom="30" />
        <button id="done" text="打过了" textSize="24sp" h="100dp" />
    </vertical>
);

device.vibrate(500); // 震动提醒

ui.done.click(() => {
    exit();
});
