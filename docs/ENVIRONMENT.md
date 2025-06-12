# Environment Variables

This document describes the environment variables required to run the AI-Enhanced Note Editor application.

## Basic Configuration

```
APP_NAME="AI-Enhanced Note Editor"
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost
```

- `APP_NAME`: The name of your application
- `APP_ENV`: The environment (local, production, etc.)
- `APP_KEY`: Laravel application key (generated with `php artisan key:generate`)
- `APP_DEBUG`: Enable/disable debug mode
- `APP_URL`: The base URL of your application

## Database Configuration

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=notes_app
DB_USERNAME=root
DB_PASSWORD=
```

- `DB_CONNECTION`: Database driver (mysql, pgsql)
- `DB_HOST`: Database host
- `DB_PORT`: Database port
- `DB_DATABASE`: Database name
- `DB_USERNAME`: Database username
- `DB_PASSWORD`: Database password

## Google OAuth Configuration

```
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_REDIRECT_URI="${APP_URL}/auth/google/callback"
```

- `GOOGLE_CLIENT_ID`: Your Google OAuth client ID
- `GOOGLE_CLIENT_SECRET`: Your Google OAuth client secret
- `GOOGLE_REDIRECT_URI`: The callback URL for Google OAuth

## OpenAI Configuration

```
OPENAI_API_KEY=your_openai_api_key
```

- `OPENAI_API_KEY`: Your OpenAI API key for AI features

## Mail Configuration

```
MAIL_MAILER=smtp
MAIL_HOST=mailpit
MAIL_PORT=1025
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_ENCRYPTION=null
MAIL_FROM_ADDRESS="hello@example.com"
MAIL_FROM_NAME="${APP_NAME}"
```

- `MAIL_MAILER`: Mail driver (smtp, mailgun, etc.)
- `MAIL_HOST`: Mail server host
- `MAIL_PORT`: Mail server port
- `MAIL_USERNAME`: Mail server username
- `MAIL_PASSWORD`: Mail server password
- `MAIL_ENCRYPTION`: Mail encryption (tls, ssl)
- `MAIL_FROM_ADDRESS`: Default "from" address
- `MAIL_FROM_NAME`: Default "from" name

## Session and Cache Configuration

```
SESSION_DRIVER=file
SESSION_LIFETIME=120
CACHE_DRIVER=file
```

- `SESSION_DRIVER`: Session storage driver
- `SESSION_LIFETIME`: Session lifetime in minutes
- `CACHE_DRIVER`: Cache storage driver

## Security Considerations

1. Never commit the `.env` file to version control
2. Use strong, unique passwords for all services
3. Keep your API keys secure
4. Use HTTPS in production
5. Regularly rotate sensitive credentials

## Production Environment

For production environments, make sure to:

1. Set `APP_ENV=production`
2. Set `APP_DEBUG=false`
3. Use secure database credentials
4. Configure proper mail settings
5. Set up SSL certificates
6. Use secure session and cache drivers
7. Configure proper logging 