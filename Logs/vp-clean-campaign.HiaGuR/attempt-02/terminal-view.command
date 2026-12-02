#!/bin/zsh
cd -- "${0:A:h}" || exit 1
printf '\033]0;HomeTransPro · VP 第 2 轮工作流日志\007'
tty > terminal-view.tty
printf 'OpenID4VP · HomeTransPro 实时工作流日志\n目录  %s\n\n' "$PWD"
exec /usr/bin/tail -n +1 -F live.log
