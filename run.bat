@echo off
REM Windows run script for nodejsscan
call venv\Scripts\activate.bat
set LANG=en_US.UTF-8
set LANGUAGE=en_US:en
set LC_ALL=en_US.UTF-8
python manage.py runserver
