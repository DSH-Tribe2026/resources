---
name: Tigris
category: infra
status: using
website: https://www.tigrisdata.com
docs: https://docs.tigrisdata.com
apis: [S3-compatible API, Tigris CLI]
last_verified: 2026-12-20
tags: [object-storage, s3, remotion]
summary: 5GB 免费对象存储，用于 Remotion 成片与素材归档。
---

bucket `dtar-files`，上传脚本 `remotion/tools/upload-renders.sh`，回写 `renders/tigris-manifest.json`。凭据保存在内网，不写入仓库。
