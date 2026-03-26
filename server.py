#!/usr/bin/env python3
"""
SalvonixTech HTTP Server
Serves static files with clean URLs, proper routing, and email API endpoint
Organized folder structure: /assets, /pages/services, /pages/blog, /pages/legal
"""

from http.server import HTTPServer, SimpleHTTPRequestHandler
import os
import sys
import json
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

# URL to file mappings for clean URLs
URL_MAPPINGS = {
    # Main pages (root level HTML files)
    '/': '/index.html',
    '/index': '/index.html',
    '/home': '/index.html',
    '/about': '/about.html',
    '/services': '/services.html',
    '/blog': '/blog.html',
    '/contact': '/contact.html',
    '/404': '/404.html',
    
    # Service pages - clean URLs mapping to /pages/services/
    '/services/web-development': '/pages/services/web-development.html',
    '/services/mobile-development': '/pages/services/mobile-development.html',
    '/services/seo': '/pages/services/seo.html',
    '/services/data-automation': '/pages/services/data-automation.html',
    '/services/cloud': '/pages/services/cloud.html',
    '/services/ecommerce': '/pages/services/E-commerce.html',
    '/services/e-commerce': '/pages/services/E-commerce.html',
    '/services/wordpress': '/pages/services/WordPress.html',
    
    # Legacy service URLs for backward compatibility
    '/web-development': '/pages/services/web-development.html',
    '/mobile-development': '/pages/services/mobile-development.html',
    '/seo': '/pages/services/seo.html',
    '/data-automation': '/pages/services/data-automation.html',
    '/cloud': '/pages/services/cloud.html',
    '/ecommerce': '/pages/services/E-commerce.html',
    '/e-commerce': '/pages/services/E-commerce.html',
    '/wordpress': '/pages/services/WordPress.html',
    
    # Blog pages - clean URLs mapping to /pages/blog/
    '/blog/react-best-practices': '/pages/blog/react-best-practices.html',
    '/blog/mejores-practicas-react': '/pages/blog/mejores-practicas-react.html',
    '/blog/mobile-app-security': '/pages/blog/mobile-app-security.html',
    '/blog/seguridad-apps-moviles': '/pages/blog/seguridad-apps-moviles.html',
    '/blog/progressive-web-apps': '/pages/blog/progressive-web-apps.html',
    '/blog/react-native-vs-flutter': '/pages/blog/react-native-vs-flutter.html',
    '/blog/ecommerce-performance-optimization': '/pages/blog/ecommerce-performance-optimization.html',
    '/blog/technical-seo-guide-2024': '/pages/blog/technical-seo-guide-2024.html',
    '/blog/web-development-trends-2024': '/pages/blog/web-development-trends-2024.html',
    '/blog/wordpress-vs-custom-development': '/pages/blog/wordpress-vs-custom-development.html',
    
    # Legacy blog URLs for backward compatibility
    '/react-best-practices': '/pages/blog/react-best-practices.html',
    '/mejores-practicas-react': '/pages/blog/mejores-practicas-react.html',
    '/mobile-app-security': '/pages/blog/mobile-app-security.html',
    '/seguridad-apps-moviles': '/pages/blog/seguridad-apps-moviles.html',
    '/progressive-web-apps': '/pages/blog/progressive-web-apps.html',
    '/react-native-vs-flutter': '/pages/blog/react-native-vs-flutter.html',
    '/ecommerce-performance-optimization': '/pages/blog/ecommerce-performance-optimization.html',
    '/technical-seo-guide-2024': '/pages/blog/technical-seo-guide-2024.html',
    '/web-development-trends-2024': '/pages/blog/web-development-trends-2024.html',
    '/wordpress-vs-custom-development': '/pages/blog/wordpress-vs-custom-development.html',
    
    # Legal pages - clean URLs mapping to /pages/legal/
    '/legal/cookies': '/pages/legal/cookies.html',
    '/legal/privacy': '/pages/legal/privacidad.html',
    '/legal/privacidad': '/pages/legal/privacidad.html',
    '/legal/terms': '/pages/legal/Términos.html',
    '/legal/terminos': '/pages/legal/Términos.html',
    
    # Legacy legal URLs for backward compatibility
    '/cookies': '/pages/legal/cookies.html',
    '/privacidad': '/pages/legal/privacidad.html',
    '/privacy': '/pages/legal/privacidad.html',
    '/terminos': '/pages/legal/Términos.html',
    '/términos': '/pages/legal/Términos.html',
    '/terms': '/pages/legal/Términos.html',
}

class CleanURLHTTPRequestHandler(SimpleHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_cors_headers()
        self.end_headers()
    
    def do_GET(self):
        path = self.path.split('?')[0].rstrip('/')
        
        # Handle root path
        if path == '':
            path = '/'
        
        # Check for API routes first
        if path.startswith('/api/'):
            self.send_error(404, 'API endpoint not found')
            return
        
        # Check URL mappings (case-insensitive)
        if path.lower() in URL_MAPPINGS:
            self.path = URL_MAPPINGS[path.lower()]
            return super().do_GET()
        
        # Handle assets folder directly
        if path.startswith('/assets/'):
            file_path = path.lstrip('/')
            if os.path.exists(file_path):
                self.path = path
                return super().do_GET()
            else:
                return self.send_404()
        
        # Handle static files (with extensions)
        if os.path.splitext(path)[1]:
            file_path = path.lstrip('/')
            if os.path.exists(file_path):
                return super().do_GET()
            else:
                return self.send_404()
        
        # Try to find HTML file in pages folder hierarchy
        possible_paths = [
            f'/pages{path}.html',
            f'/pages{path}/index.html',
            f'{path}.html',
        ]
        
        for try_path in possible_paths:
            file_path = try_path.lstrip('/')
            if os.path.exists(file_path):
                self.path = try_path
                return super().do_GET()
        
        return self.send_404()
    
    def do_POST(self):
        path = self.path.split('?')[0]
        
        if path == '/api/contact':
            return self.handle_contact_form()
        else:
            self.send_error(404, 'Not Found')
    
    def send_cors_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
    
    def handle_contact_form(self):
        content_type = self.headers.get('Content-Type', '')
        content_length = int(self.headers.get('Content-Length', 0))
        post_data = self.rfile.read(content_length)
        
        try:
            if 'application/json' in content_type:
                data = json.loads(post_data.decode('utf-8'))
            else:
                self.send_json_response(400, {'success': False, 'error': 'Content-Type must be application/json'})
                return
            
            name = data.get('name', '').strip()
            email = data.get('email', '').strip()
            phone = data.get('phone', '').strip()
            company = data.get('company', '').strip()
            service = data.get('service', '').strip()
            budget = data.get('budget', '').strip()
            message = data.get('message', '').strip()
            
            if not name or not email or not message:
                self.send_json_response(400, {'success': False, 'error': 'Name, email and message are required'})
                return
            
            email_body = f"""
New Contact Form Submission from SalvonixTech Website

Name: {name}
Email: {email}
Phone: {phone}
Company: {company}
Service of Interest: {service}
Budget: {budget}

Message:
{message}

---
This email was sent from the SalvonixTech website contact form.
            """
            
            try:
                smtp_host = os.environ.get('SMTP_HOST', '')
                smtp_port = int(os.environ.get('SMTP_PORT', '587'))
                smtp_user = os.environ.get('SMTP_USER', '')
                smtp_pass = os.environ.get('SMTP_PASS', '')
                
                if smtp_host and smtp_user and smtp_pass:
                    msg = MIMEMultipart()
                    msg['From'] = smtp_user
                    msg['To'] = 'info@salvonixtech.net'
                    msg['Subject'] = f'New Contact Form Submission from {name}'
                    msg['Reply-To'] = email
                    msg.attach(MIMEText(email_body, 'plain'))
                    
                    with smtplib.SMTP(smtp_host, smtp_port) as server:
                        server.starttls()
                        server.login(smtp_user, smtp_pass)
                        server.send_message(msg)
                    
                    self.send_json_response(200, {'success': True, 'message': 'Email sent successfully'})
                else:
                    print(f"Contact form submission (SMTP not configured):\n{email_body}")
                    self.send_json_response(200, {'success': True, 'message': 'Form received successfully'})
            
            except Exception as e:
                print(f"Email sending error: {str(e)}")
                print(f"Form data saved:\n{email_body}")
                self.send_json_response(200, {'success': True, 'message': 'Form received'})
        
        except json.JSONDecodeError:
            self.send_json_response(400, {'success': False, 'error': 'Invalid JSON data'})
        except Exception as e:
            self.send_json_response(500, {'success': False, 'error': str(e)})
    
    def send_json_response(self, status_code, data):
        self.send_response(status_code)
        self.send_header('Content-Type', 'application/json')
        self.send_cors_headers()
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.end_headers()
        self.wfile.write(json.dumps(data).encode('utf-8'))
    
    def send_404(self):
        if os.path.exists('404.html'):
            self.send_response(404)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
            self.end_headers()
            with open('404.html', 'rb') as f:
                self.wfile.write(f.read())
        else:
            self.send_error(404, 'File not found')
    
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def log_message(self, format, *args):
        sys.stdout.write("%s - - [%s] %s\n" %
                         (self.address_string(),
                          self.log_date_time_string(),
                          format%args))
        sys.stdout.flush()

if __name__ == '__main__':
    port = 5000
    host = '0.0.0.0'
    
    server_address = (host, port)
    httpd = HTTPServer(server_address, CleanURLHTTPRequestHandler)
    
    print(f"Server running on http://{host}:{port}/")
    print("Clean URLs enabled - organized folder structure:")
    print("  /services/* -> /pages/services/")
    print("  /blog/* -> /pages/blog/")
    print("  /legal/* -> /pages/legal/")
    print("  /assets/* -> /assets/")
    print("Contact form API available at /api/contact")
    print("Press Ctrl+C to stop the server")
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        sys.exit(0)
