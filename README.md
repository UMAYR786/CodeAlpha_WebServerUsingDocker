# CodeAlpha_WebServerUsingDocker
# 🚀 CodeAlpha DevOps Internship - Task 4

## Dockerized Static Web Server using Nginx

This project demonstrates the deployment of a static website using Docker and the official Nginx web server image. It was developed as part of the **CodeAlpha DevOps Internship** to gain hands-on experience with containerization and web server deployment.

---

## 📌 Project Overview

The website is deployed inside a Docker container using Nginx. Docker volume mounting is used to serve the HTML, CSS, JavaScript, and asset files directly from the host machine.

This project showcases the fundamentals of Docker, web server deployment, and GitHub version control.

---

## 🛠️ Technologies Used

- 🐳 Docker
- 🌐 Nginx
- 💻 HTML5
- 🎨 CSS3
- ⚡ JavaScript
- 🔧 Git
- ☁️ GitHub

---

## 📂 Project Structure

```
CodeAlpha_WebServerUsingDocker/
│── index.html
│── CodeAlpha Task 4.css
│── CodeAlpha Task 4.js
│── Assets/
│── Screenshots/
│── docker file.md
│── README.md
```

---

## 🚀 Docker Commands Used

### Pull the Nginx Image

```bash
docker pull nginx
```

### Run the Container

```bash
docker run -d --name codealpha-webserver -p 8080:80 -v "<Project_Path>:/usr/share/nginx/html" nginx
```

### List Running Containers

```bash
docker ps
```

### Stop the Container

```bash
docker stop codealpha-webserver
```

### Start the Container

```bash
docker start codealpha-webserver
```

### Remove the Container

```bash
docker rm codealpha-webserver
```

---

## ▶️ How to Run

1. Clone the repository.

```bash
git clone https://github.com/UMAYR786/CodeAlpha_WebServerUsingDocker.git
```

2. Navigate to the project directory.

```bash
cd CodeAlpha_WebServerUsingDocker
```

3. Pull the Nginx Docker image.

```bash
docker pull nginx
```

4. Run the Docker container.

```bash
docker run -d --name codealpha-webserver -p 8080:80 -v "<Project_Path>:/usr/share/nginx/html" nginx
```

5. Open your browser and visit:

```
http://localhost:8080
```

---

## 📸 Project Screenshot

> Add a screenshot of your webpage here.

Example:

```
screenshots/homepage.png
```
<img width="1920" height="1080" alt="Screenshot (70)" src="https://github.com/user-attachments/assets/a86c1122-fc12-4f69-a8f9-f5963b09cf0d" />
<img width="1920" height="1080" alt="Docker container" src="https://github.com/user-attachments/assets/fa902351-b36d-4f44-bcf8-76d723c1f8ca" />
<img width="1920" height="1080" alt="docker ps" src="https://github.com/user-attachments/assets/78e2d963-71cf-48e6-8e9d-58568c8380bf" />

---

## 🎯 Learning Outcomes

- Understanding Docker containers
- Deploying a web server using Nginx
- Working with Docker volume mounting
- Port mapping in Docker
- Version control using Git & GitHub
- Managing container lifecycle

---

## 👨‍💻 Author

**Syed Muhammad Umair**

DevOps Enthusiast | Linux • Docker • Git • CI/CD | Software Engineering Graduate | Learning Cloud & Automation

GitHub: https://github.com/UMAYR786

LinkedIn: *(Add your LinkedIn profile URL here)*

---

## 📄 License

This project is licensed under the MIT License.
