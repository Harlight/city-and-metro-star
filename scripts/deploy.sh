#!/usr/bin/env bash
# 一键提交部署脚本：构建 → 快速回归 → 提交 → 推送 GitHub
# 用法:
#   bash scripts/deploy.sh                     # 构建校验后提交并推送（自动生成提交信息）
#   bash scripts/deploy.sh "修复某某问题"       # 用给定信息提交并推送
#   bash scripts/deploy.sh --no-verify         # 跳过回归测试，直接构建+提交+推送
set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$(pwd)"

MSG=""
SKIP_VERIFY=0
for arg in "$@"; do
  case "$arg" in
    --no-verify) SKIP_VERIFY=1 ;;
    *) MSG="$arg" ;;
  esac
done

echo "==> [1/5] 工作区检查"
if [ -n "$(git status --porcelain)" ]; then
  CHANGED=$(git status --porcelain | wc -l | tr -d ' ')
  echo "    有 $CHANGED 个文件改动"
else
  echo "    工作区干净，没有需要提交的内容"
  read -r -p "    仍要继续（拉取远端并推送）? [y/N] " yn
  [ "${yn:-n}" = "y" ] || exit 0
fi

echo "==> [2/5] 拉取远端"
git fetch origin
if git rev-parse --verify origin/main >/dev/null 2>&1; then
  BEHIND=$(git rev-list --count HEAD..origin/main 2>/dev/null || echo 0)
  if [ "$BEHIND" != "0" ]; then
    echo "    本地落后远端 $BEHIND 个提交，执行 rebase..."
    git rebase origin/main
  else
    echo "    已是最新"
  fi
fi

if [ "$(git status --porcelain | wc -l | tr -d ' ')" != "0" ]; then
  echo "==> [3/5] 构建 + 回归"
  node scripts/build.mjs
  if [ "$SKIP_VERIFY" = "1" ]; then
    echo "    (--no-verify) 跳过回归测试"
  else
    echo "    运行 verify-game（36 图全量校验）..."
    node scripts/verify-game.mjs
  fi
else
  echo "==> [3/5] 无改动，跳过构建回归"
fi

echo "==> [4/5] 提交"
if [ -n "$(git status --porcelain)" ]; then
  if [ -z "$MSG" ]; then
    # 自动生成提交信息：取改动文件的摘要
    MSG="Deploy: update $(git status --porcelain | awk '{print $2}' | head -3 | paste -sd' ')"
    [ "$(git status --porcelain | wc -l | tr -d ' ')" -gt 3 ] && MSG="$MSG 等"
    MSG="$MSG ($(date +%Y-%m-%d))"
  fi
  git add -A
  git commit -m "$MSG"
else
  echo "    没有新提交（本地已与远端一致或无改动）"
fi

echo "==> [5/5] 推送 GitHub (origin/main)"
git push origin main

echo "完成 ✔  https://github.com/Harlight/city-and-metro-star"
