# AI Log — Stage 12: Docker Compose

## Objective

Containerize the entire BrickStore application using Docker Compose, allowing the database, backend and frontend to start together with a single command.

## AI assistance

ChatGPT was used to assist with:

- Understanding the Stage 12 requirements.
- Creating the backend Dockerfile.
- Creating the multi-stage frontend Dockerfile.
- Configuring Nginx for React Router.
- Creating Docker ignore files.
- Extending Docker Compose to include all three services.
- Configuring environment variables and JWT settings.
- Implementing database connection retries.
- Configuring internal Docker networking.
- Configuring CORS and the frontend API URL.
- Troubleshooting Docker Desktop and WSL.
- Preparing functional and persistence tests.
- Preparing project documentation.

## Implementation decisions

The application is divided into three Docker services:

- MariaDB for persistent database storage.
- Node.js and Express for the backend API.
- Nginx for serving the production React frontend.

The backend runs as a non-root user.

The frontend uses a multi-stage Docker build to avoid including Node.js and development dependencies in the final production image.

The existing database volume was preserved.

The frontend communicates with the API through localhost:3001, while the backend communicates with MariaDB through the internal Docker hostname db.

The existing authentication, authorization, CRUD operations and application design were preserved.

## Problems encountered and solutions

### Docker build freezing

During the initial build, the frontend dependency installation became unresponsive at the npm ci step.

The build remained blocked for approximately eleven minutes and was manually interrupted.

Additional diagnostic commands showed that the problem was not limited to BrickStore, as basic Docker containers also failed to start normally.

### Docker Desktop engine startup failure

Docker Desktop became unresponsive during engine startup and shutdown.

The following diagnostic steps were performed:

- Checking Docker Engine status.
- Checking WSL distribution status.
- Checking Windows virtualization services.
- Inspecting Docker Desktop logs.
- Restarting Docker Desktop.
- Restarting Windows.
- Shutting down WSL.

### Insufficient disk space

An attempt to update WSL returned error code 0x80070070, indicating insufficient disk space.

Disk space was released by removing unnecessary applications and files.

WSL was then successfully updated.

Docker functionality was restored after the disk cleanup and WSL update. The exact original cause of the engine failure could not be isolated.

### Docker storage migration

To prevent future storage problems, Docker Desktop disk storage was relocated from the C: drive to the D: drive using the Docker Desktop settings.

The new storage location was:

D:\DockerData\DockerDesktopWSL

Existing Docker images and database volumes were verified after the migration.

### Successful application build

After resolving the environment issues, both application images were successfully built in approximately 22.5 seconds.

All three containers started successfully, and MariaDB reported a healthy status.

## Verification

The student verified:

- Docker Engine functionality using docker version.
- Container execution using the hello-world image.
- npm registry connectivity from a Node.js container.
- Successful Docker Compose build.
- Successful startup of all three services.
- Frontend accessibility on port 8080.
- User authentication.
- Inventory functionality.
- Browser refresh on product detail pages.
- Database persistence after Docker Compose restart.

## Final result

BrickStore is fully containerized and can be started using docker compose up --build -d.

The application no longer requires separately started frontend and backend development servers.

All previously implemented functionality is preserved, and the project is ready for final deployment verification and presentation.