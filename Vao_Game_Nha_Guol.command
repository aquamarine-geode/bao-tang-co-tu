#!/bin/bash
cd "$(dirname "$0")"

echo "============================================================"
echo "  Đang khởi động Nhà Gươl Văn Hóa Dân Tộc Cơ Tu 3D..."
echo "============================================================"

if command -v python3 >/dev/null 2>&1; then
  python3 server.py
elif [ -x /usr/bin/python3 ]; then
  /usr/bin/python3 server.py
elif [ -x /opt/homebrew/bin/python3 ]; then
  /opt/homebrew/bin/python3 server.py
else
  echo "Không tìm thấy Python 3 trên máy. Vui lòng cài đặt Python 3!"
  read -n 1 -s -r -p "Nhấn phím bất kỳ để đóng..."
fi
