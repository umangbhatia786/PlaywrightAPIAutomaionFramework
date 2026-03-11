# Playwright API Testing Framework

A robust and scalable API testing framework built with Playwright for automated testing of REST APIs. This framework provides a structured approach to API testing with reusable components, proper test organization, and comprehensive reporting.

## 🚀 Features

- **Playwright-Powered**: Leverages Playwright's powerful API testing capabilities
- **TypeScript Support**: Full TypeScript implementation for better type safety
- **Modular Architecture**: Well-organized structure with separate layers for config, helpers, services, and utilities
- **Reusable Components**: Service classes and helper functions for maintainable test code
- **Comprehensive Reporting**: HTML reports with detailed test execution results
- **CI/CD Ready**: Configured for continuous integration with proper retry mechanisms
- **Parallel Execution**: Support for running tests in parallel for faster execution

## 📁 Project Structure

```
playwright-api-framework/
├── src/
│   ├── config/
│   │   └── env.ts                 # Environment configuration
│   ├── helpers/
│   │   └── apiClient.ts           # API context creation utilities
│   ├── services/
│   │   └── libraryServices.ts     # Library API service methods
│   └── utils/
│       └── testData.ts            # Test data generation utilities
├── tests/
│   └── library.spec.ts            # Library API test suite
├── playwright-report/             # Generated test reports
├── test-results/                  # Test execution results
├── package.json                   # Project dependencies and scripts
├── playwright.config.ts           # Playwright configuration
└── tsconfig.json                  # TypeScript configuration
```

## 🛠️ Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd playwright-api-framework
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers** (if needed for any UI testing)
   ```bash
   npx playwright install
   ```

## ⚙️ Configuration

### Environment Configuration

Update the base URL and other environment variables in `src/config/env.ts`:

```typescript
export const ENV = {
    baseURL: 'http://216.10.245.166'  // Update with your API base URL
};
```

### Playwright Configuration

The framework is configured via `playwright.config.ts` with the following key settings:

- **Test Directory**: `./tests`
- **Timeout**: 30 seconds per test
- **Parallel Execution**: Disabled by default (can be enabled for CI)
- **Retries**: 1 retry on CI, 0 locally
- **Reporting**: HTML and list reporters
- **Tracing**: Retain traces on failure for debugging

## 🏃‍♂️ Running Tests

### Run All Tests

```bash
npx playwright test
```

### Run Specific Test File

```bash
npx playwright test tests/library.spec.ts
```

### Run Tests with Specific Tag

```bash
npx playwright test --grep "Add Book"
```

### Run Tests in Debug Mode

```bash
npx playwright test --debug
```

### Run Tests in Headed Mode (if UI components are involved)

```bash
npx playwright test --headed
```

### Generate and View HTML Report

```bash
npx playwright show-report
```

## 📊 Test Reports

After test execution, reports are generated in the `playwright-report/` directory:

- **HTML Report**: Interactive report with detailed test results, screenshots, and traces
- **JSON Report**: Machine-readable format for CI/CD integration

Access the HTML report by running:
```bash
npx playwright show-report
```

## 🏗️ Architecture

### Core Components

1. **API Client (`apiClient.ts`)**
   - Creates and configures Playwright API request contexts
   - Handles common headers and base URL configuration

2. **Service Layer (`libraryServices.ts`)**
   - Encapsulates API endpoints as methods
   - Provides clean interface for test scenarios
   - Handles request/response logic

3. **Test Data Utilities (`testData.ts`)**
   - Generates dynamic test data
   - Ensures test isolation with unique data

4. **Configuration (`env.ts`)**
   - Centralized environment settings
   - Easy switching between environments

### Test Structure

Tests follow a standard Playwright test structure:

```typescript
test.describe('Suite Name', () => {
    test.beforeAll('Setup', async () => {
        // Initialize API context and services
    });

    test('Test Case', async () => {
        // Test logic
        const response = await service.method(payload);
        expect(response.status()).toBe(200);
    });
});
```

## 🔧 Development

### Adding New API Services

1. Create a new service class in `src/services/`
2. Implement methods for API endpoints
3. Use the API context from the constructor

Example:
```typescript
export class NewService {
    constructor(private apiContext: APIRequestContext) {}

    async getData(id: string) {
        return this.apiContext.get(`/endpoint/${id}`);
    }
}
```

### Adding Test Data Generators

Add utility functions in `src/utils/testData.ts`:

```typescript
export function generateNewPayload() {
    return {
        // Generate test data
    };
}
```

### Writing Tests

1. Import required services and utilities
2. Set up API context in `beforeAll` or `beforeEach`
3. Write test cases using service methods
4. Assert response status and data

## 🚀 CI/CD Integration

The framework is configured for CI/CD with:

- **Retry Logic**: Automatic retries on CI failures
- **Parallel Workers**: Configurable worker count for CI
- **Forbid Only**: Prevents accidental `.only` commits in CI
- **HTML Reports**: Publish reports as artifacts

### Example GitHub Actions Workflow

```yaml
name: API Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npx playwright test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## 🐛 Debugging

### Enable Tracing

Traces are automatically captured on test failures. View them in the HTML report.

### Debug Mode

Run tests in debug mode to step through execution:

```bash
npx playwright test --debug
```

### API Debugging

- Check network logs in Playwright traces
- Use `console.log()` for response inspection
- Verify API endpoints and payloads

## 📈 Best Practices

1. **Test Isolation**: Each test should be independent
2. **Data Management**: Use unique test data to avoid conflicts
3. **Assertion Strategy**: Assert both status codes and response content
4. **Error Handling**: Proper error handling in service methods
5. **Documentation**: Keep tests well-documented with clear descriptions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 🆘 Support

For issues and questions:

1. Check the [Playwright documentation](https://playwright.dev/)
2. Review existing issues in the repository
3. Create a new issue with detailed information

---

**Happy Testing! 🚀**