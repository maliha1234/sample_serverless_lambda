# Sample AWS Lambda Project

A comprehensive sample AWS Lambda project built with Node.js, featuring API Gateway integration, local testing capabilities, and deployment configurations.

## 🚀 Features

- **AWS Lambda Function** with comprehensive HTTP method handling (GET, POST, PUT, DELETE)
- **API Gateway Integration** with CORS support
- **Local Testing** with mock events and context
- **Serverless Framework** configuration for easy deployment
- **AWS SDK Integration** for DynamoDB and S3
- **Error Handling** with proper HTTP status codes
- **Environment Variables** support
- **CloudFormation Resources** (DynamoDB table, S3 bucket)

## 📁 Project Structure

```
sample-lambda-project/
├── index.js              # Main Lambda handler function
├── test-local.js          # Local testing script
├── package.json           # Node.js dependencies and scripts
├── serverless.yml         # Serverless Framework configuration
├── .env.example           # Environment variables template
├── events/                # Sample event files for testing
│   ├── api-gateway-get.json
│   ├── api-gateway-post.json
│   └── direct-invoke.json
└── README.md             # This file
```

## 🛠 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (version 18.x or later)
- [AWS CLI](https://aws.amazon.com/cli/) configured with your credentials
- [Serverless Framework](https://www.serverless.com/) (optional, for deployment)

## 📦 Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd /path/to/sample-lambda-project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Serverless Framework globally (optional):**
   ```bash
   npm install -g serverless
   ```

## 🧪 Testing

### Local Testing

Run the local test suite to verify the Lambda function works correctly:

```bash
npm run local-test
```

This will execute various test scenarios including:
- Direct Lambda invocation
- API Gateway GET requests
- API Gateway POST requests with JSON body
- API Gateway PUT requests with path parameters
- API Gateway DELETE requests
- Error handling for invalid JSON

### Unit Testing with Jest

Run Jest tests (add test files in `__tests__` directory):

```bash
npm test
```

## 🚀 Deployment

### Option 1: Using Serverless Framework (Recommended)

1. **Deploy to AWS:**
   ```bash
   serverless deploy
   ```

2. **Deploy to specific stage/region:**
   ```bash
   serverless deploy --stage prod --region us-west-2
   ```

3. **Remove deployment:**
   ```bash
   serverless remove
   ```

### Option 2: Manual AWS CLI Deployment

1. **Package the function:**
   ```bash
   npm run package
   ```

2. **Deploy using AWS CLI:**
   ```bash
   npm run deploy
   ```

   Note: Make sure to create the Lambda function first in AWS Console or update the function name in package.json

### Option 3: Using AWS SAM (Alternative)

Create a `template.yaml` file for SAM deployment if preferred.

## 🔧 Configuration

### Environment Variables

The Lambda function supports the following environment variables:

- `STAGE`: Deployment stage (dev, staging, prod)
- `DYNAMODB_TABLE`: DynamoDB table name
- `S3_BUCKET`: S3 bucket name

Copy `.env.example` to `.env` and update values as needed.

### AWS Permissions

The Lambda function requires the following AWS permissions:

- **DynamoDB**: Query, Scan, GetItem, PutItem, UpdateItem, DeleteItem
- **S3**: GetObject, PutObject, DeleteObject
- **CloudWatch Logs**: CreateLogGroup, CreateLogStream, PutLogEvents

## 📡 API Endpoints

When deployed with API Gateway, the following endpoints are available:

### GET /
- **Description**: Health check endpoint
- **Response**: Basic Lambda information

### GET /api/test?param1=value1&param2=value2
- **Description**: GET request with query parameters
- **Response**: Echoes query parameters

### POST /api/users
- **Description**: Create a new user
- **Body**: JSON object with user data
- **Response**: Success message with received data

### PUT /api/users/{id}
- **Description**: Update user by ID
- **Path Parameters**: `id` - User ID
- **Body**: JSON object with updated user data
- **Response**: Success message with path parameters and updated data

### DELETE /api/users/{id}
- **Description**: Delete user by ID
- **Path Parameters**: `id` - User ID
- **Response**: Success message with path parameters

## 🛠 Local Development

### Running with Serverless Offline

For local API Gateway simulation:

```bash
serverless offline
```

This starts a local server on `http://localhost:3000`

### Testing with curl

Example API calls:

```bash
# GET request
curl -X GET "http://localhost:3000/api/test?param1=hello&param2=world"

# POST request
curl -X POST "http://localhost:3000/api/users" \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'

# PUT request
curl -X PUT "http://localhost:3000/api/users/123" \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com"}'

# DELETE request
curl -X DELETE "http://localhost:3000/api/users/123"
```

## 🔍 Monitoring and Logging

- **CloudWatch Logs**: All console.log statements appear in CloudWatch
- **X-Ray Tracing**: Enable in serverless.yml for request tracing
- **CloudWatch Metrics**: Lambda execution metrics available in CloudWatch

## 🚨 Error Handling

The Lambda function includes comprehensive error handling:

- **400 Bad Request**: Invalid JSON in request body
- **500 Internal Server Error**: Unexpected errors with stack trace logging
- **CORS Headers**: Included in all responses for browser compatibility

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the package.json file for details.

## 🆘 Support

For questions or issues:

1. Check the AWS Lambda documentation
2. Review CloudWatch logs for error details
3. Verify AWS permissions and configuration
4. Test locally using the provided test scripts

## 🔗 Useful Resources

- [AWS Lambda Developer Guide](https://docs.aws.amazon.com/lambda/latest/dg/)
- [Serverless Framework Documentation](https://www.serverless.com/framework/docs/)
- [AWS SDK for JavaScript](https://docs.aws.amazon.com/sdk-for-javascript/)
- [API Gateway Documentation](https://docs.aws.amazon.com/apigateway/)
