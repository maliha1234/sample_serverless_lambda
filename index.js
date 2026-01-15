const AWS = require('aws-sdk');

// Initialize AWS SDK (optional - for interacting with other AWS services)
const dynamodb = new AWS.DynamoDB.DocumentClient();
const s3 = new AWS.S3();

/**
 * AWS Lambda Handler Function
 * This is the main entry point for the Lambda function
 * 
 * @param {Object} event - The event object containing request data
 * @param {Object} context - The context object containing runtime information
 * @returns {Object} - Response object with statusCode, headers, and body
 */
exports.handler = async (event, context) => {
    console.log('Event received:', JSON.stringify(event, null, 2));
    console.log('Context:', JSON.stringify(context, null, 2));

    try {
        // Extract HTTP method and path (for API Gateway integration)
        const httpMethod = event.httpMethod || 'UNKNOWN';
        const path = event.path || '/';
        
        // Sample business logic based on HTTP method
        let response;
        
        switch (httpMethod) {
            case 'GET':
                response = await handleGetRequest(event);
                break;
            case 'POST':
                response = await handlePostRequest(event);
                break;
            case 'PUT':
                response = await handlePutRequest(event);
                break;
            case 'DELETE':
                response = await handleDeleteRequest(event);
                break;
            default:
                response = {
                    statusCode: 200,
                    headers: {
                        'Content-Type': 'application/json',
                        'Access-Control-Allow-Origin': '*',
                        'Access-Control-Allow-Headers': 'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token',
                        'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS'
                    },
                    body: JSON.stringify({
                        message: 'Hello from Lambda!',
                        timestamp: new Date().toISOString(),
                        requestId: context.awsRequestId,
                        event: event
                    })
                };
        }

        return response;

    } catch (error) {
        console.error('Error processing request:', error);
        
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({
                error: 'Internal Server Error',
                message: error.message,
                requestId: context.awsRequestId
            })
        };
    }
};

/**
 * Handle GET requests
 */
async function handleGetRequest(event) {
    const queryParams = event.queryStringParameters || {};
    
    return {
        statusCode: 200,
        headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        },
        body: JSON.stringify({
            message: 'GET request successful',
            queryParameters: queryParams,
            timestamp: new Date().toISOString()
        })
    };
}

/**
 * Handle POST requests
 */
async function handlePostRequest(event) {
    let requestBody = {};
    
    try {
        requestBody = event.body ? JSON.parse(event.body) : {};
    } catch (error) {
        return {
            statusCode: 400,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({
                error: 'Invalid JSON in request body'
            })
        };
    }

    // Example: Save to DynamoDB (uncomment and configure as needed)
    /*
    const params = {
        TableName: 'YourTableName',
        Item: {
            id: Date.now().toString(),
            data: requestBody,
            timestamp: new Date().toISOString()
        }
    };
    
    await dynamodb.put(params).promise();
    */

    return {
        statusCode: 201,
        headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        },
        body: JSON.stringify({
            message: 'POST request successful',
            receivedData: requestBody,
            timestamp: new Date().toISOString()
        })
    };
}

/**
 * Handle PUT requests
 */
async function handlePutRequest(event) {
    const pathParams = event.pathParameters || {};
    let requestBody = {};
    
    try {
        requestBody = event.body ? JSON.parse(event.body) : {};
    } catch (error) {
        return {
            statusCode: 400,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({
                error: 'Invalid JSON in request body'
            })
        };
    }

    return {
        statusCode: 200,
        headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        },
        body: JSON.stringify({
            message: 'PUT request successful',
            pathParameters: pathParams,
            updatedData: requestBody,
            timestamp: new Date().toISOString()
        })
    };
}

/**
 * Handle DELETE requests
 */
async function handleDeleteRequest(event) {
    const pathParams = event.pathParameters || {};

    return {
        statusCode: 200,
        headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        },
        body: JSON.stringify({
            message: 'DELETE request successful',
            pathParameters: pathParams,
            timestamp: new Date().toISOString()
        })
    };
}
