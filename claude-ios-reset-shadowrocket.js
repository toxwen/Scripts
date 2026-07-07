/*
Claude iOS 重置登录态 - Shadowrocket 版
用途：临时拦截 Claude 账号/API 请求，返回 401 session_expired，促使 App 回到登录页。
回到登录页后请立即关闭模块。
*/

const url = $request && $request.url ? $request.url : "";

const body = JSON.stringify({
  type: "error",
  error: {
    type: "session_expired",
    message: "Session expired"
  }
});

const headers = {
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
  "Pragma": "no-cache",
  "Set-Cookie": [
    "routingHint=; Max-Age=0; Path=/; Domain=.claude.ai; Secure; HttpOnly; SameSite=Lax",
    "sessionKey=; Max-Age=0; Path=/; Domain=.claude.ai; Secure; HttpOnly; SameSite=Lax"
  ]
};

try {
  if (typeof $notify === "function") {
    $notify("Claude iOS 重置登录态", "已返回 401 session_expired", url);
  } else if (typeof $notification !== "undefined" && $notification.post) {
    $notification.post("Claude iOS 重置登录态", "已返回 401 session_expired", url);
  }
} catch (e) {}

$done({
  response: {
    status: 401,
    headers,
    body
  }
});
