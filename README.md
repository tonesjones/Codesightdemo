# Black Duck Codesight Demo Project

This is a deliberately vulnerable demo project designed to showcase Black Duck's Codesight IDE plugin capabilities. It contains intentional security vulnerabilities, hardcoded secrets, and GPL2 licensed dependencies.

## What to Look For

### Security Vulnerabilities

When you run the Codesight plugin on this project, you should see findings for:

#### SQL Injection Vulnerabilities
- **Python** (`python/app.py`):
  - `get_user()`: User ID passed directly to SQL query
  - `search_users()`: Search term interpolated into LIKE clause
  - `update_user_email()`: Email and user ID not parameterized
  - `delete_user()`: User ID not parameterized

- **JavaScript** (`javascript/server.js`):
  - `/api/user/:id` endpoint: User ID directly in query
  - `/api/search` endpoint: Search query term directly interpolated
  - `/api/user/:id/update` endpoint: Email and name fields directly in UPDATE statement
  - `/api/user/:id` DELETE endpoint: User ID not parameterized

#### Hardcoded Secrets
- **Python**:
  - API_KEY: Live API key hardcoded
  - DATABASE_PASSWORD: Database credentials in code
  - AWS_SECRET: AWS credentials in code

- **JavaScript**:
  - API_KEY: Test API key hardcoded
  - DATABASE_PASSWORD: Production DB password
  - JWT_SECRET: JWT signing key in code
  - STRIPE_KEY: Stripe API key hardcoded

### Vulnerable & GPL2 Dependencies

The project includes packages with potential licensing issues:

**Python** (requirements.txt):
- `gnupg` - GPL2 licensed
- `classdump` - GPL2 licensed
- Older versions of common packages with known vulnerabilities

**JavaScript** (package.json):
- `gnupg` - GPL2 licensed
- `classdump` - GPL2 licensed

## Project Structure

```
CodesightDemo/
├── python/
│   └── app.py          # Python app with SQL injection & hardcoded secrets
├── javascript/
│   └── server.js       # Node.js/Express app with SQL injection & hardcoded secrets
├── requirements.txt    # Python dependencies with GPL2 packages
├── package.json        # Node.js dependencies with GPL2 packages
└── README.md           # This file
```

## Expected Codesight Findings

When running the Black Duck Codesight plugin on this project, you should see:

1. **Security Issues**:
   - Multiple SQL injection vulnerabilities (critical severity)
   - Hardcoded credentials/secrets (high severity)
   - Sensitive data exposure (high severity)

2. **License Compliance Issues**:
   - GPL2 licensed dependencies flagged for potential compliance concerns
   - Dependency license audit results

3. **Vulnerable Dependencies**:
   - Known vulnerabilities in older package versions
   - Supply chain security risks

## Usage

This is a demonstration project and is NOT intended for production use. It's designed to be analyzed by security tools like Black Duck Codesight.

### For IDE Plugin Demo

1. Open this entire directory in your IDE (VS Code, JetBrains, etc.)
2. Activate the Black Duck Codesight plugin
3. Scan the project
4. Review the findings for SQL injection, hardcoded secrets, and licensing issues

## Notes

- All vulnerabilities are intentional and for demonstration purposes only
- The code is not meant to be executed
- Credentials shown are fake and for demo purposes only
- This demonstrates both Python and JavaScript/Node.js security scanning capabilities
