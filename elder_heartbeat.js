/**
 * 「活着」常驻版 v4（系统级 · 智流开源脚本示例）
 *
 * 核心理念：有人在弄手机，手机就必然有轻微晃动；有晃动，就是人活着。
 * 主通道：原生加速度计逐样本差值检测——拿起、放下、兜里走动、桌上被碰，
 *         任何轻微移动都会触发「当天首次报平安」→ 发一条平安短信（一天仅一条）。
 * 兜底通道：亮屏轮询（每分钟），覆盖「只碰屏幕不动机身」的极端情况。
 *
 * 权限：短信发送（SEND_SMS）。
 * 部署五步：① 授权（无障碍/悬浮窗/短信）② 电池优化豁免 ③ 开机自启
 *          ④ 最近任务锁定 ⑤ 手动跑一次测试短信。
 * 需真机验证/调校：
 *   - MOVEMENT_THRESHOLD（默认 0.6）需按机型标定：太灵敏会误报，太钝会漏报，
 *     建议 0.4–1.0 区间内测试「轻轻拿起手机」是否触发；
 *   - 部分 ROM 可能节流后台传感器，若收不到事件，亮屏兜底通道仍可工作；
 *   - 常驻传感器监听有少量电量开销（约每日百分之几），如实告知。
 * 诚实边界：脚本存活依赖宿主（智流）保活，强行停止任何 App 都无法存活；
 *           无活动日不发短信，由子女端每日电话提醒兜底。
 */

var FAMILY_PHONE = "13800000000";       // TODO: 替换为子女手机号
var PEACE_TEXT  = "【活着】爸妈今日平安。";
var MOVEMENT_THRESHOLD = 0.6;           // 加速度差值阈值（m/s²），按机型调校

var SENT_TODAY = false;
var TODAY = new Date().toDateString();

// 每日状态落盘：跨重启保留「今天已报平安」标记
var stateFile = "/sdcard/zhflow/alive_state.txt";
try {
    var s = files.read(stateFile);
    if (s && s.split("\n")[0] === TODAY) { SENT_TODAY = true; }
} catch (e) {}

function reportPeace() {
    if (SENT_TODAY) { return; }
    SENT_TODAY = true;
    files.write(stateFile,
        TODAY + "\n" + new Date().toLocaleString() + " 检测到活动，自动报平安\n");
    try {
        android.telephony.SmsManager.getDefault()
            .sendTextMessage(FAMILY_PHONE, null, PEACE_TEXT, null, null);
        toast("已报平安");
    } catch (e) {
        files.append("/sdcard/zhflow/alive.log",
            new Date().toLocaleString() + " 平安短信发送失败: " + e + "\n");
    }
}

// —— 主通道：原生加速度计，逐样本差值检测轻微晃动 ——
try {
    var sensorManager = context.getSystemService(android.content.Context.SENSOR_SERVICE);
    var accelSensor = sensorManager.getDefaultSensor(
        android.hardware.Sensor.TYPE_ACCELEROMETER);
    var lastMag = -1;

    var listener = new android.hardware.SensorEventListener({
        onSensorChanged: function (event) {
            var x = event.values[0], y = event.values[1], z = event.values[2];
            var mag = Math.sqrt(x * x + y * y + z * z);
            if (lastMag < 0) { lastMag = mag; return; }
            var delta = Math.abs(mag - lastMag);
            lastMag = mag;
            if (delta > MOVEMENT_THRESHOLD) { reportPeace(); }
        },
        onAccuracyChanged: function (sensor, accuracy) {}
    });
    sensorManager.registerListener(
        listener, accelSensor,
        android.hardware.SensorManager.SENSOR_DELAY_NORMAL);
} catch (e) {
    files.append("/sdcard/zhflow/alive.log",
        new Date().toLocaleString() + " 传感器注册失败: " + e + "\n");
}

// —— 兜底通道：亮屏轮询（每分钟）——
var lastScreenOn = device.isScreenOn();
setInterval(function () {
    var now = new Date().toDateString();
    if (now !== TODAY) { TODAY = now; SENT_TODAY = false; }  // 新的一天重置
    var on = device.isScreenOn();
    if (on && !lastScreenOn) { reportPeace(); }
    lastScreenOn = on;
}, 60 * 1000);
