# Class 3 – AI Assisted Application Deployment Using Nginx

Deployment of an AI-generated portfolio website on an **AWS EC2 Ubuntu server** using **Nginx**, followed by troubleshooting common web server errors and securing the site with a free **HTTPS certificate**.

## Tech Stack
- **AWS EC2** – Ubuntu Server
- **Nginx** – web server
- **HTML, CSS, JavaScript** – portfolio website (generated with AI assistance)
- **Git & GitHub** – version control and file transfer
- **sslip.io** – free wildcard DNS used as a dummy domain
- **Let's Encrypt + Certbot** – free SSL/TLS certificate

## Repository Structure
```
├── index.html                                # Portfolio page
├── css/
│   └── style.css                             # Styling, responsive layout, dark mode theme
├── js/
│   └── script.js                             # Dark mode toggle, mobile menu, form validation
└── Nginx_Website_Deployment_Task_File.pdf    # Full documentation with screenshots
```

## Task 1: Website Deployment with Nginx
- Connected to AWS EC2 instance
- Updated server packages, then installed and enabled Nginx
- Built a one-page portfolio (navbar, hero, about, projects, contact form, dark mode) using AI
- Configured an Nginx server block with gzip compression and 30-day caching using AI
- Deployed the site and transferred files using Git
- Created and resolved common errors:
  - **502 Bad Gateway** – no backend running on the upstream port
  - **403 Forbidden** – file permissions removed with `chmod 000`
  - **404 Not Found** – wrong `root` path in the Nginx config
  - **Timeout Error**
- Tested responses using `curl -I`

## Task 2: HTTPS Setup with a Free SSL Certificate
- Pointed a dummy domain (sslip.io) to the server's Elastic IP
- Opened ports **80** and **443** in the EC2 Security Group
- Obtained and installed a Let's Encrypt certificate using Certbot
- Switched the site from HTTP to HTTPS and verified the TLS handshake
- Created and resolved **Port 443 blocked** error

## Learning Outcomes
- Deploying and serving a static website with Nginx on a cloud server
- Reading Nginx error and access logs to diagnose 4xx/5xx errors
- Using Git to move and update files on a server
- Securing a website with HTTPS using Let's Encrypt
