#!/bin/bash

# Test Automation Scripts

function install() {
    echo "Installing dependencies..."
    npm install
    echo "Installation complete!"
}

function build() {
    echo "Building project..."
    npm run build
    echo "Build complete!"
}

function start_server() {
    echo "Starting server..."
    npm run dev
}

function run_cypress() {
    echo "Running Cypress tests..."
    npm run cypress:run
}

function run_playwright() {
    echo "Running Playwright tests..."
    npm run playwright
}

function run_mocha() {
    echo "Running Mocha tests..."
    npm test
}

function run_api() {
    echo "Running API tests..."
    npm run api:test
}

function run_appium() {
    echo "Starting Appium server..."
    npm run appium:start &
    
    sleep 3
    
    echo "Running Appium tests..."
    npm run appium:test
}

function run_all_tests() {
    echo "Running all tests..."
    npm run build
    
    # Start server in background
    npm run dev &
    SERVER_PID=$!
    
    sleep 3
    
    echo "Running Cypress..."
    npm run cypress:run
    
    echo "Running Playwright..."
    npm run playwright
    
    echo "Running Mocha..."
    npm test
    
    echo "Running API tests..."
    npm run api:test
    
    # Kill server
    kill $SERVER_PID
    
    echo "All tests complete!"
}

function cleanup() {
    echo "Cleaning up..."
    rm -rf dist
    rm -rf node_modules
    rm -rf .nyc_output
    rm -rf coverage
    echo "Cleanup complete!"
}

function show_help() {
    echo "Test Automation Project - Available Commands:"
    echo ""
    echo "Usage: ./scripts.sh <command>"
    echo ""
    echo "Commands:"
    echo "  install       - Install dependencies"
    echo "  build         - Build TypeScript"
    echo "  start         - Start development server"
    echo "  cypress       - Run Cypress tests"
    echo "  playwright    - Run Playwright tests"
    echo "  mocha         - Run Mocha tests"
    echo "  api           - Run API tests"
    echo "  appium        - Run Appium tests"
    echo "  all           - Run all tests"
    echo "  cleanup       - Clean build artifacts"
    echo "  help          - Show this help message"
    echo ""
}

case "$1" in
    install)
        install
        ;;
    build)
        build
        ;;
    start)
        start_server
        ;;
    cypress)
        run_cypress
        ;;
    playwright)
        run_playwright
        ;;
    mocha)
        run_mocha
        ;;
    api)
        run_api
        ;;
    appium)
        run_appium
        ;;
    all)
        run_all_tests
        ;;
    cleanup)
        cleanup
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        echo "Unknown command: $1"
        show_help
        exit 1
        ;;
esac
