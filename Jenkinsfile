pipeline {
  agent any
  environment {
    IMAGE = "my-app:${env.BUILD_NUMBER}"
  }
  stages {
    stage('Build') {
      steps {
        sh 'docker build -t $IMAGE .'
      }
    }
    stage('Test') {
      steps {
        sh '''
          docker rm -f my-app-test || true
          docker run -d --name my-app-test -e PORT=3000 $IMAGE
          sleep 5
          docker exec my-app-test node test.js || { docker logs my-app-test; exit 1; }
          docker rm -f my-app-test
        '''
      }
    }
    stage('Deploy') {
      steps {
        sh '''
          docker rm -f my-app || true
          docker run -d --name my-app -p 8081:3000 $IMAGE
        '''
      }
    }
  }
}

