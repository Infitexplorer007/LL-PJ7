web: cd backend/secondbrain && python manage.py migrate && gunicorn secondbrain.wsgi:application --bind 0.0.0.0:${PORT:-8000} --log-file -
