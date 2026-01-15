const { handler } = require('./index');

// Mock context object
const mockContext = {
    awsRequestId: 'test-request-id-123',
    functionName: 'sample-lambda',
    functionVersion: '$LATEST',
    getRemainingTimeInMillis: () => 30000
};

// Test different event types
async function runTests() {
    console.log('🚀 Starting Local Lambda Tests...\n');

    // Test 1: Direct Lambda invocation (no HTTP)
    console.log('📋 Test 1: Direct Lambda invocation');
    try {
        const directEvent = {
            message: 'Hello Lambda!',
            data: { key: 'value' }
        };
        
        const result1 = await handler(directEvent, mockContext);
        console.log('✅ Result:', JSON.stringify(result1, null, 2));
    } catch (error) {
        console.error('❌ Error:', error);
    }
    console.log('\n' + '='.repeat(50) + '\n');

    // Test 2: API Gateway GET request
    console.log('📋 Test 2: API Gateway GET request');
    try {
        const getEvent = {
            httpMethod: 'GET',
            path: '/api/test',
            queryStringParameters: {
                param1: 'value1',
                param2: 'value2'
            },
            headers: {
                'Content-Type': 'application/json'
            }
        };
        
        const result2 = await handler(getEvent, mockContext);
        console.log('✅ Result:', JSON.stringify(result2, null, 2));
    } catch (error) {
        console.error('❌ Error:', error);
    }
    console.log('\n' + '='.repeat(50) + '\n');

    // Test 3: API Gateway POST request
    console.log('📋 Test 3: API Gateway POST request');
    try {
        const postEvent = {
            httpMethod: 'POST',
            path: '/api/users',
            body: JSON.stringify({
                name: 'John Doe',
                email: 'john@example.com',
                age: 30
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        };
        
        const result3 = await handler(postEvent, mockContext);
        console.log('✅ Result:', JSON.stringify(result3, null, 2));
    } catch (error) {
        console.error('❌ Error:', error);
    }
    console.log('\n' + '='.repeat(50) + '\n');

    // Test 4: API Gateway PUT request
    console.log('📋 Test 4: API Gateway PUT request');
    try {
        const putEvent = {
            httpMethod: 'PUT',
            path: '/api/users/123',
            pathParameters: {
                id: '123'
            },
            body: JSON.stringify({
                name: 'Jane Doe',
                email: 'jane@example.com'
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        };
        
        const result4 = await handler(putEvent, mockContext);
        console.log('✅ Result:', JSON.stringify(result4, null, 2));
    } catch (error) {
        console.error('❌ Error:', error);
    }
    console.log('\n' + '='.repeat(50) + '\n');

    // Test 5: API Gateway DELETE request
    console.log('📋 Test 5: API Gateway DELETE request');
    try {
        const deleteEvent = {
            httpMethod: 'DELETE',
            path: '/api/users/123',
            pathParameters: {
                id: '123'
            },
            headers: {
                'Content-Type': 'application/json'
            }
        };
        
        const result5 = await handler(deleteEvent, mockContext);
        console.log('✅ Result:', JSON.stringify(result5, null, 2));
    } catch (error) {
        console.error('❌ Error:', error);
    }
    console.log('\n' + '='.repeat(50) + '\n');

    // Test 6: Invalid JSON in POST body
    console.log('📋 Test 6: Invalid JSON in POST body');
    try {
        const invalidPostEvent = {
            httpMethod: 'POST',
            path: '/api/users',
            body: 'invalid json {',
            headers: {
                'Content-Type': 'application/json'
            }
        };
        
        const result6 = await handler(invalidPostEvent, mockContext);
        console.log('✅ Result:', JSON.stringify(result6, null, 2));
    } catch (error) {
        console.error('❌ Error:', error);
    }

    console.log('\n🎉 All tests completed!');
}

// Run the tests
if (require.main === module) {
    runTests().catch(console.error);
}

module.exports = { runTests };
