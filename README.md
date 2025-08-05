# cms-app

This project is a scholarship management system that consists of a Spring Boot backend and a React frontend. 

## Project Structure

The project is organized into two main directories:

- **backend**: Contains the Spring Boot application responsible for handling API requests related to scholarship applications.
- **cms-frontend**: Contains the React application that provides the user interface for interacting with the scholarship management system.

## Backend

The backend is built using Spring Boot and includes the following components:

- **CmsApplication.java**: The main entry point for the Spring Boot application.
- **ScholarshipController.java**: Handles HTTP requests for managing scholarship applications.
- **ScholarshipApplication.java**: Represents the data structure for a scholarship application.
- **ScholarshipRepository.java**: Provides CRUD operations for scholarship applications.
- **application.properties**: Configuration properties for the Spring Boot application.

To run the backend, navigate to the `backend` directory and use Maven to build and run the application.

## Frontend

The frontend is built using React and includes the following components:

- **App.jsx**: The main component that sets up routing and includes the Navbar and various pages.
- **Components**: Contains reusable components such as Navbar, Home, ScholarshipSearch, and more.
- **Pages**: Contains page components like ApplyScholarship, which allows users to apply for scholarships.

To run the frontend, navigate to the `cms-frontend` directory and use npm to install dependencies and start the application.

## Getting Started

1. Clone the repository.
2. Navigate to the `backend` directory and run `mvn spring-boot:run` to start the backend server.
3. Navigate to the `cms-frontend` directory, run `npm install` to install dependencies, and then `npm start` to start the React application.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.