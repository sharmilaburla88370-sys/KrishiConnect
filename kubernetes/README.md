# Minikube starter deployment
These manifests are a learning starter, not a production cluster. PostgreSQL is expected to be provided separately for this starter (for example, a local managed database); the simple Docker Compose setup is the recommended complete local environment.

1. Start Minikube: `minikube start`
2. Use Minikube's Docker engine: `minikube docker-env` (Windows PowerShell: `minikube -p minikube docker-env --shell powershell | Invoke-Expression`; macOS/Linux: `eval $(minikube docker-env)`)
3. From project root, build images:
   `docker build -t krishiconnect-backend:latest ./backend`
   `docker build -t krishiconnect-frontend:latest ./frontend`
   `docker build -t krishiconnect-ai:latest ./ai-service`
4. Create namespace and config:
   `kubectl apply -f kubernetes/namespace.yaml`
   `kubectl apply -f kubernetes/configmap.yaml`
5. Copy `secrets.example.yaml` to `secrets.yaml`, edit password, then apply it. Do not commit secrets.
6. Apply workload and services:
   `kubectl apply -f kubernetes/backend.yaml`
   `kubectl apply -f kubernetes/frontend.yaml`
   `kubectl apply -f kubernetes/ai-service.yaml`
   `kubectl apply -f kubernetes/services.yaml`
7. Check: `kubectl get pods -n krishiconnect`
8. Open frontend: `minikube service frontend -n krishiconnect`

For a complete Kubernetes database deployment, add a PostgreSQL StatefulSet and PersistentVolumeClaim, then configure the backend secret and config to point at it. Do not use the demo password for a public deployment.
