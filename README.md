# Session Hijacking Awareness Extension

⚠️ DISCLAIMER  
This project is strictly for **educational and cybersecurity awareness purposes only**.  
It demonstrates how malicious browser extensions can abuse permissions to capture session data.

❌ Do not deploy on real users  
❌ Do not use outside a controlled lab environment  

## Purpose
- Security awareness workshops
- Demonstration of browser extension abuse
- Defensive education

## Components
- Chrome Extension (Manifest v1)
- PHP receiver (demo only)

## Usage
- Load extension using Chrome "Load Unpacked"
- Test on localhost or test accounts only

## Legal
The author is not responsible for misuse of this project.

## Remote Hosting
- Remote Server Usage (Demonstration Only)

- Host a Public Server
- Set up a publicly accessible server with PHP support (Apache/Nginx).

- Deploy the Receiver Script
- Upload the capture.php file to the server’s web directory.

- Data Capture Flow
- When the extension runs in a controlled environment, it sends captured session-related data to the hosted endpoint.
- The server script appends the received data to captured_demo.txt for demonstration and analysis purposes.

- Verification
- Confirm that incoming requests are logged by checking updates in captured_demo.txt.

This mechanism is included strictly to demonstrate how insecure designs can expose session data and should only be used in isolated lab or test environments.
