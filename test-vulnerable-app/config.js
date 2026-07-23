// VULNERABILITY: Hardcoded secrets and credentials
module.exports = {
    database: {
        host: 'localhost',
        user: 'root',
        password: 'root123',  // Hardcoded password
        database: 'myapp'
    },
    jwt_secret: 'my-super-secret-key-12345',  // Hardcoded JWT secret
    aws: {
        accessKeyId: 'AKIAIOSFODNN7EXAMPLE',  // Hardcoded AWS key
        secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY'  // Hardcoded AWS secret
    },
    stripe_key: 'sk_live_abcdefghijklmnop123456',  // Hardcoded API key
    encryption_key: '1234567890abcdef',  // Weak encryption key
    debug: true,  // Debug mode enabled in production
    disable_ssl: true  // SSL disabled
};
