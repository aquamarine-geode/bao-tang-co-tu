@echo off
title Bao Tang Nghe Thuat 3D
echo =======================================================
echo    DANG KHOI CHAY BAO TANG NGHE THUAT 3D CHAT LUONG CAO
echo =======================================================
echo.
echo Vui long doi trong giay lat, trinh duyet web se tu dong mo len...
echo.

python server.py
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Khong tim thay Python! Dang thu mo truc tiep bang trinh duyet...
    start http://localhost:8000
)

pause
