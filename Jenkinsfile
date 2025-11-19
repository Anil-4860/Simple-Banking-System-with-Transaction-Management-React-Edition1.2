// Declarative Jenkins pipeline for the Simple Banking System
// Stages: checkout, frontend build, backend build, build Docker images, optional push & deploy
// Assumptions:
// - Jenkins agent(s) have Docker available when running docker.build or docker.withRegistry
// - If pushing images, create a Jenkins credential (username/password) with id 'docker-registry-creds'
// - This pipeline uses Linux shell (`sh`) steps. For Windows agents replace `sh` with `bat` commands.

pipeline {
  agent any

  parameters {
    string(name: 'REGISTRY', defaultValue: '', description: 'Optional Docker registry (e.g. myregistry.io/myorg). Leave empty to build local images only')
    booleanParam(name: 'PUSH_IMAGES', defaultValue: false, description: 'Push built images to the registry specified above')
    booleanParam(name: 'DEPLOY_WITH_COMPOSE', defaultValue: false, description: 'Run `docker compose up -d --build` on the agent after images are built (agent must have docker/docker-compose)')
  }

  environment {
    // Derived tag for images
    IMAGE_TAG = "${env.BUILD_NUMBER ?: 'local'}-${env.GIT_COMMIT ?: 'nogit'}"
    // Provide a credentials binding id in Jenkins if you want to push to a registry
    DOCKER_CREDENTIALS_ID = 'docker-registry-creds' // create this credential in Jenkins if using PUSH_IMAGES
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install & Build Frontend') {
      // Use a node image to run build in a consistent environment
      agent {
        docker {
          image 'node:18-alpine'
          args '--no-cache'
        }
      }
      steps {
        script {
          if (isUnix()) {
            sh 'node -v && npm -v'
            // ensure dependencies are installed and build
            sh 'npm ci'
            sh 'npm run build'
          } else {
            bat 'node -v && npm -v'
            bat 'npm ci'
            bat 'npm run build'
          }
        }
        archiveArtifacts artifacts: 'dist/**', fingerprint: true
      }
    }

    stage('Install Backend Dependencies') {
      agent {
        docker {
          image 'node:18-alpine'
          args '--no-cache'
        }
      }
      steps {
        dir('backend') {
          script {
            if (isUnix()) {
              sh 'node -v && npm -v'
              sh 'npm ci'
            } else {
              bat 'node -v && npm -v'
              bat 'npm ci'
            }
          }
          // optionally run tests here if present
          // sh 'npm test'
        }
      }
    }

    stage('Build Docker Images') {
      agent any
      steps {
        script {
          def registry = params.REGISTRY?.trim()
          def tag = env.IMAGE_TAG.replaceAll('[^a-zA-Z0-9_.-]', '_')

          // Backend image
          def backendImageName = registry ? "${registry}/simple-banking-backend:${tag}" : "simple-banking-backend:${tag}"
          echo "Building backend image: ${backendImageName}"
          def backendImage = docker.build(backendImageName, 'backend')

          // Frontend image (built static files are in ./dist)
          def frontendImageName = registry ? "${registry}/simple-banking-frontend:${tag}" : "simple-banking-frontend:${tag}"
          echo "Building frontend image: ${frontendImageName}"
          def frontendImage = docker.build(frontendImageName, '.')

          // Push images if requested
          if (params.PUSH_IMAGES) {
            if (!registry) {
              error 'PUSH_IMAGES is true but REGISTRY is empty. Set REGISTRY to push images.'
            }

            // Use docker.withRegistry to login using Jenkins credentials (username/password)
            docker.withRegistry("https://${registry}", env.DOCKER_CREDENTIALS_ID) {
              echo "Pushing backend image: ${backendImageName}"
              backendImage.push()
              echo "Pushing frontend image: ${frontendImageName}"
              frontendImage.push()
            }
          }
        }
      }
    }

    stage('Optional: Deploy (docker compose)') {
      when {
        expression { return params.DEPLOY_WITH_COMPOSE }
      }
      steps {
        // This step executes docker compose on the agent. The agent must have docker and docker-compose available
        script {
          if (isUnix()) {
            sh '''
              echo "Deploying with docker compose..."
              docker compose up -d --build
            '''
          } else {
            bat """
              echo Deploying with docker compose...
              docker compose up -d --build
            """
          }
        }
      }
    }
  }

  post {
    always {
      // Collect any useful logs or artifacts
      echo 'Pipeline finished — collecting workspace and artifacts'
      archiveArtifacts artifacts: 'backend/package-lock.json, backend/package.json, package-lock.json, package.json', allowEmptyArchive: true
    }
    success {
      echo 'Build succeeded'
    }
    failure {
      echo 'Build failed — check the console output for details'
    }
  }
}
