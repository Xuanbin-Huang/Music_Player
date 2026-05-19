import React, { useState } from "react";
import QRCode from "qrcode.react";

export default function MusicQRPage() {
  const [audioUrl, setAudioUrl] = useState(
    "hhttps://videotourl.com/audio/1779184174807-09fffcf2-71c1-4352-beaf-87e8fb94acf1.mp3"
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-50 p-6">
      <div className="bg-white p-6 rounded-2xl shadow w-full max-w-lg">
        <h1 className="text-xl font-semibold mb-4">扫码播放音乐</h1>

        <label className="text-sm text-gray-600">音频URL：</label>
        <input
          value={audioUrl}
          onChange={(e) => setAudioUrl(e.target.value)}
          className="w-full border rounded-lg p-2 mt-2 mb-4"
          placeholder="输入你的MP3直链"
        />

        <audio controls className="w-full mb-4">
          <source src={audioUrl} />
          浏览器不支持音频播放
        </audio>

        <div className="flex flex-col items-center">
          <p className="text-sm text-gray-500 mb-2">扫码播放</p>
          <QRCode value={audioUrl} size={180} />
        </div>
      </div>

      <div className="text-xs text-gray-400 text-center max-w-lg">
        使用方法：\n
        1. 把你的音频上传到网盘或服务器获取直链\n
        2. 粘贴到上方输入框\n
        3. 用手机扫码即可播放
      </div>
    </div>
  );
}
