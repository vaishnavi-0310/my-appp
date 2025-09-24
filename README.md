# My App - Jenkins CI/CD with Docker
This is a simple Python application with a basic Jenkins CI/CD pipeline running inside a Docker container.


## Objective
Set up a basic Jenkins pipeline to automate the process of building and deploying an
application.

## Tools
- Cloud Instance
- Jenkins
- Docker

## What I Did
- Launched EC2 (Ubuntu) with ports 8080 & 8081.
- Installed Docker and Jenkins.
- reated a simple Node.js app with Dockerfile and Jenkinsfile.
- ushed the app to GitHub (my-appp).
- Set up a Jenkins pipeline: Build → Test → Deploy.
- Fixed Docker permissions for Jenkins.
- Deployed app in Docker container on port 8081.
- Enabled auto-start for Jenkins and app on EC2 boot.

## Launch EC2 Instance
Go to AWS EC2 Console → **Launch Instance**
2. Choose:
   - AMI: Ubuntu 22.04 LTS
   - Instance type: t2.medium (or free-tier t2.micro)
   - Key pair: create/download one
   - Security group:
     - TCP 22 (SSH)
     - TCP 8080 (Jenkins)
     - TCP 8081 (App)
3. Launch the instance.
4. SSH into EC2:
   ```bash
   ssh -i my-key.pem ubuntu@EC2_PUBLIC_DNS


## Commands

1. Install and Test Docker: 
   ```bash
   sudo apt update && sudo apt upgrade -y
   sudo apt install -y docker.io
   sudo systemctl enable docker
   sudo usermod -aG docker ubuntu
   docker run --rm hello-world



2. Install Jenkins: 
   ```bash
   sudo apt install -y openjdk-17-jre
   curl -fsSL https://pkg.jenkins.io/debian-stable/jenkins.io-2023.key | sudo tee /usr/share/keyrings/jenkins-keyring.asc
   echo deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/ | sudo tee /etc/apt/sources.list.d/jenkins.list
   sudo apt update
   sudo apt install -y jenkins
   sudo systemctl enable jenkins
   sudo systemctl start jenkins


3. Access & setup Jenkins: 
   ```bash
   http://<EC2_PUBLIC_DNS>:8080
   sudo cat /var/lib/jenkins/secrets/initialAdminPassword

4. Access Docker:
   ```bash
   http://<EC2_PUBLIC_DNS>:8081
   

5. Create my-app Project Folder:
   ```bash
   mkdir ~/my-app && cd ~/my-app



6. Initialize Git and Push to GitHub: 
   ```bash
   sudo apt install -y git
   git config --global user.name "Your Name"
   git config --global user.email "your-email@example.com"

   cd ~/my-app
   git init
   git add .
   git commit -m "Initial commit: my-app project with Jenkinsfile"

   git remote add origin https://github.com/<your-username>/my-appp.git
   git branch -M main
   git push -u origin main

Use a GitHub Personal Access Token (PAT) when prompted for password.

7. Fix Docker Permission Issue:  
   ```bash
   sudo usermod -aG docker jenkins
   sudo systemctl restart jenkins

8. Check Docker access as Jenkins:
   ```bash
   sudo su - jenkins
   docker ps
   exit

