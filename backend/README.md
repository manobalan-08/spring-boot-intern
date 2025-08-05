# CMS Backend Application

This is the backend for the CMS (Scholarship Management System) application built using Spring Boot. The backend handles all the API requests related to scholarship applications.

## Project Structure

- **src/main/java/com/example/cms**: Contains the main application code.
  - **CmsApplication.java**: The entry point of the Spring Boot application.
  - **controller**: Contains controllers for handling HTTP requests.
    - **ScholarshipController.java**: Manages scholarship application requests.
  - **model**: Contains the data models.
    - **ScholarshipApplication.java**: Represents the scholarship application data structure.
  - **repository**: Contains the data access layer.
    - **ScholarshipRepository.java**: Provides CRUD operations for scholarship applications.

- **src/main/resources**: Contains configuration files.
  - **application.properties**: Configuration properties for the Spring Boot application.

- **pom.xml**: Maven configuration file for managing dependencies and build settings.

## Getting Started

### Prerequisites

- Java 11 or higher
- Maven

### Running the Application

1. Clone the repository.
2. Navigate to the `backend` directory.
3. Run the following command to start the application:

   ```
   mvn spring-boot:run
   ```

### API Endpoints

- **POST /api/scholarships**: Create a new scholarship application.
- **GET /api/scholarships**: Retrieve all scholarship applications.
- **GET /api/scholarships/{id}**: Retrieve a specific scholarship application by ID.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.