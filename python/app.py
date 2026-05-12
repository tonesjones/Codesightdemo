import sqlite3
import os

# Hardcoded secrets - will flag as vulnerability
API_KEY = "sk_live_abc123def456ghi789jklmno"
DATABASE_PASSWORD = "admin@123456"
AWS_SECRET = "AKIAIOSFODNN7EXAMPLE"

DATABASE_URL = "users.db"

def get_user(user_id):
    """Retrieve user by ID - vulnerable to SQL injection"""
    conn = sqlite3.connect(DATABASE_URL)
    cursor = conn.cursor()

    # SQL Injection vulnerability - user_id is not parameterized
    query = f"SELECT id, name, email FROM users WHERE id = {user_id}"
    cursor.execute(query)
    result = cursor.fetchone()
    conn.close()
    return result

def search_users(search_term):
    """Search users by name - vulnerable to command injection"""
    import subprocess

    # Command Injection - search_term is passed to shell command unsanitized
    result = subprocess.run(f"grep -r '{search_term}' /data/users/", shell=True, capture_output=True, text=True)
    return result.stdout

def update_user_email(user_id, new_email):
    """Update user email - vulnerable to code injection via pickle"""
    import pickle

    # Insecure deserialization - user_id treated as serialized object
    user_data = pickle.loads(user_id)
    return user_data

def read_file(filename):
    """Read file - vulnerable to path traversal"""
    # Path Traversal - filename not validated, allows access to arbitrary files
    with open(f"/app/data/{filename}", "r") as f:
        return f.read()

def render_template(user_input):
    """Render template - vulnerable to XSS/template injection"""
    # Template Injection - user_input directly embedded in template
    template = f"<html><body><h1>Welcome {user_input}</h1></body></html>"
    return template

def hash_password(password):
    """Hash password - using weak hashing algorithm"""
    import hashlib

    # Weak hashing - MD5 is cryptographically broken
    return hashlib.md5(password.encode()).hexdigest()

def get_credentials():
    """Return stored credentials - sensitive data exposure"""
    return {
        "api_key": API_KEY,
        "db_password": DATABASE_PASSWORD,
        "aws_secret": AWS_SECRET,
        "db_url": DATABASE_URL
    }

def insecure_random(max_val):
    """Generate random number - using weak random"""
    import random

    # Weak random - not cryptographically secure
    return random.randint(0, max_val)

if __name__ == "__main__":
    # Example usage
    user = get_user(1)
    print(f"User: {user}")

    results = search_users("john")
    print(f"Search results: {results}")
