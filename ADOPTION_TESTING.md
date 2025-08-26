# Pet Adoption System - Testing Guide

## Backend Setup

1. **Start MySQL Database**
   - Ensure MySQL is running on localhost:3306
   - Database: `app_db` (will be created automatically)
   - Username: `root`
   - Password: `trp@4555`

2. **Start Spring Boot Backend**
   ```bash
   cd springapp
   ./mvnw spring-boot:run
   ```
   - Backend will start on http://localhost:8080
   - Sample pets will be automatically loaded

3. **Test Backend Endpoints**
   - Health check: http://localhost:8080/api/health
   - API root: http://localhost:8080/api
   - Test adoption: http://localhost:8080/api/test-adoption
   - Get pets: http://localhost:8080/api/pets
   - Adoption requests: http://localhost:8080/api/adoption-requests

## Frontend Setup

1. **Start React App**
   ```bash
   cd reactapp
   npm install
   npm start
   ```
   - Frontend will start on http://localhost:8081

2. **Test Adoption Form**
   - Navigate to any pet listing
   - Click on "Adopt" or "Adoption Request" button
   - Fill out the form with:
     - Name: Your name
     - Email: Your email
     - Phone: Your phone (optional)
     - Message: Why you want to adopt
   - Submit the form

## Testing Adoption Request

### Manual API Test
```bash
curl -X POST http://localhost:8080/api/adoption-requests \
  -H "Content-Type: application/json" \
  -d '{
    "petId": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "123-456-7890",
    "message": "I would love to adopt this pet!"
  }'
```

### Expected Response
```json
{
  "id": 1,
  "petId": 1,
  "applicantName": "John Doe",
  "applicantEmail": "john@example.com",
  "applicantPhone": "123-456-7890",
  "message": "I would love to adopt this pet!",
  "status": "Pending",
  "submissionDate": "2024-01-01T10:00:00"
}
```

## Troubleshooting

1. **CORS Issues**
   - Backend CORS is configured for localhost:8081 and localhost:3000
   - Check browser console for CORS errors

2. **Database Connection**
   - Verify MySQL is running
   - Check application.properties for correct database credentials
   - Look for database connection errors in backend logs

3. **Validation Errors**
   - Ensure all required fields are filled
   - Email must be valid format
   - Pet ID must exist and be available for adoption

4. **Frontend Issues**
   - Check browser console for JavaScript errors
   - Verify API_BASE_URL in constants.js points to http://localhost:8080/api
   - Ensure backend is running before testing frontend

## Database Schema

### AdoptionRequest Table
- `id`: Primary key
- `petId`: Reference to pet being adopted
- `applicantName`: Applicant's full name
- `applicantEmail`: Applicant's email address
- `applicantPhone`: Applicant's phone number (optional)
- `message`: Adoption request message
- `status`: Request status (Pending, Approved, Rejected)
- `submissionDate`: When request was submitted

### Pet Table
- `id`: Primary key
- `name`: Pet's name
- `species`: Pet species (Dog, Cat, Bird, etc.)
- `breed`: Pet breed
- `age`: Pet's age
- `description`: Pet description
- `imageUrl`: Pet's image URL
- `adoptionStatus`: Available, Pending, or Adopted
