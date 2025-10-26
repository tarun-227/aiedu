# **Documentation**: Dockerizing and Running C Tutor

**Done by Ajwad Hussain, Roll No: CS24B2002**

## Steps to Dockerize and Run the Website

- **Move Dockerfile:** Place the `Dockerfile` inside the `Code-Tutor-main` folder (where `package.json` is located).
- **Create .dockerignore:** Add a `.dockerignore` file to avoid copying unnecessary files:
   - node_modules
   - .next
   - .git
   - Dockerfile
   - npm-debug.log
   - dist
   - *.log
   - .dockerignore
- **Dockerfile Content:**
   ```dockerfile
   FROM node:20.11.1-alpine
   ENV PORT=9002
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build
   EXPOSE 9002
   CMD ["npm", "run", "start"]
   ```
- **Build the Docker Image:**
   - Open a terminal in the `Code-Tutor-main` directory.
   - Run:
      ```
      docker build -t nextn .
      ```
- **Run the Docker Container:**
   - After building, run:
      ```
      docker run -p 9002:9002 nextn
      ```
   - Open your browser and go to [http://localhost:9002](http://localhost:9002)

## What This Does

- Builds and runs the C Tutor website in a Docker container.
- Ensures all dependencies are installed and the app is production-ready.
- Makes the app accessible at http://localhost:9002 while the container is running.

---

**Author:** Ajwad Hussain  
**Roll No:** CS24B2002
