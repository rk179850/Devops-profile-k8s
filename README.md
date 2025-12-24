# DevOps Profile App – Kubernetes Project 🚀

This project is a **full-stack DevOps profile application** deployed on **Kubernetes** using **Docker and Minikube**.

The application consists of:
- A **React frontend** that displays a personal DevOps profile
- A **Node.js backend API** that serves profile data
- Both services run as **Docker containers inside Kubernetes pods**

## Tech Stack Used

- Frontend: React.js
- Backend: Node.js (Express)
- Containerization: Docker
- Orchestration: Kubernetes
- Local Kubernetes Cluster: Minikube
- OS: Linux containers

## Project Structure

devops-profile-k8s/
├── backend/
│ ├── index.js
│ ├── package.json
│ └── Dockerfile
│
├── frontend/
│ ├── src/
│ ├── package.json
│ └── Dockerfile
│
├── k8s/
│ ├── backend-deployment.yaml
│ ├── backend-service.yaml
│ ├── frontend-deployment.yaml
│ └── frontend-service.yaml
│
└── README.md

## Prerequisites

Make sure the following tools are installed:

- Docker Desktop
- Minikube
- kubectl
- Node.js
- Git



## How to Run This Project (Step-by-Step)

### Step 1: Start Minikube

```bash
minikube start --driver=docker

# Verify cluster:

kubectl get nodes

# Step 2: Configure Docker to Use Minikube

minikube docker-env | Invoke-Expression

# Step 3: Build Docker Images

From the project root directory:

docker build -t backend:1.0 ./backend
docker build -t frontend:1.0 ./frontend


# Verify images:
docker images

Step 4: Deploy Application to Kubernetes
kubectl apply -f k8s/


# Verify pods:

kubectl get pods

# Step 5: Check Kubernetes Services

kubectl get svc

# Step 6: Access the Application

# This will open the application in your browser.

minikube service frontend-service

# How to Verify Containers Are Running

# Check pod and container status:

kubectl get pods

# Describe a pod to see container details:

kubectl describe pod <pod-name>





