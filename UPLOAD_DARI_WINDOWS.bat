@echo off
setlocal
cd /d "%~dp0"
echo PENDAMPING AKADEMIK - UPLOAD KE GITHUB
where git >nul 2>nul
if errorlevel 1 (
 echo Git belum terpasang. Pasang Git for Windows atau gunakan GitHub Desktop.
 pause
 exit /b 1
)
if not exist ".git" git init
rem Penting: repositori kosong bernama sas-genap-biologi-xii harus dibuat terlebih dahulu.
git add index.html assets data gambar .nojekyll README.md BLOGGER_SEMATAN_RINGAN.html BLOGGER_TOMBOL_SAJA.html
if errorlevel 1 goto :error
git commit -m "Publikasikan latihan SAS Genap Biologi XII"
rem Jika belum ada commit baru, git akan melanjutkan dengan commit yang ada.
git branch -M main
rem Mengatur origin ke repositori milik akun GitHub tersambung.
git remote remove origin >nul 2>nul
git remote add origin https://github.com/jasatesisjogja-cell/sas-genap-biologi-xii.git
if errorlevel 1 goto :error
git push -u origin main
if errorlevel 1 goto :error
echo Selesai mengunggah file. Aktifkan Settings - Pages - Deploy from a branch - main - /(root).
pause
exit /b 0
:error
echo Upload belum berhasil. Periksa nama repository, login GitHub dan pengaturan Git.
pause
exit /b 1
