FROM python:3.12-slim

# Instal uv agar sesuai dengan workflow backend kamu
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

WORKDIR /app

# Copy file dependency dulu agar proses build Docker lebih cepat (caching)
COPY pyproject.toml uv.lock ./

# Instal semua dependency Python dari uv.lock
RUN uv sync --frozen --no-cache --no-install-project

# Copy seluruh isi folder backend
COPY . .

# Kumpulkan static files (CSS/JS Django Admin) agar dilayani WhiteNoise
RUN uv run python manage.py collectstatic --noinput

EXPOSE 8000

# Jalankan migrasi otomatis lalu nyalakan server Django dengan port dinamis Railway
CMD ["sh", "-c", "uv run python manage.py migrate && uv run python manage.py runserver 0.0.0.0:${PORT:-8000}"]
