English Study Hub V2.0 — 静态 PWA 更新包
1. 已备份旧版学习数据后，将本包解压，所有程序文件上传到原 GitHub 仓库根目录，覆盖同名文件并新增 courses.js。沿用原 Pages URL。不要上传个人历史资料 JSON。
2. 发布后打开原桌面 App，必要时在 Safari 打开原地址并刷新；V2 设置内有检查应用更新。
3. 在 V2 档案页使用追加导入个人资料包；不要使用设置页的替换备份功能来导入资料包。
数据兼容：保留 esh-v1 存储键，首次升级保存旧副本，保留原任务、复习卡、计时及统计。不同设备数据分开。内置课程为原创补充训练，不冒充历史课程或教材。到 2026-12-05 默认暂停新课，可在设置取消。新课程可通过追加 JSON 导入（kind: esh-pack-v2, archives: [], cards: [], courses: [{id,sub,title,module,steps:[{name,min,prompt,key,audio?}]}]）。AI 批改通过复制提示与导入 JSON 手动衔接，尚无在线 AI、云同步。公开仓库不要放个人资料或 API 密钥。
测试：JavaScript 语法检查及 Node 模拟存储/逻辑测试通过。真实 Safari、离线缓存、安装更新尚需部署后验证。
