# Swift Sports Frontend (Vapor)

A modern web application built with **Swift** and the **Vapor** web framework that consumes data from **The Sports DB API** to display match archiver information for Arsenal vs Chelsea.

## 🚀 Features

- **Server-Side Rendering**: Built with Vapor 4 and the Leaf templating engine.
- **Dynamic API Integration**: Fetches real-time (cached) match data from TheSportsDB.
- **Premium UI**: Modern design with glassmorphism effects, responsive layout, and custom CSS.
- **Type Safety**: Fully typed Swift models for API data decoding.

## 🛠 Prerequisites

- [Swift 5.10+](https://www.swift.org/download/)
- [Vapor Toolbox](https://docs.vapor.codes/install/windows/) (optional, but recommended)

## 📦 Installation

1. Clone the repository.
2. Open terminal in the project directory.
3. Build the project:
   ```bash
   swift build
   ```

## 🏃 Running

To start the server:
```bash
swift run
```
The application will be available at `http://localhost:8080`.

## 📂 Project Structure

- `Sources/App/Models`: Swift data structures for the API.
- `Sources/App/routes.swift`: API fetching and routing logic.
- `Resources/Views`: Leaf HTML templates.
- `Public/css`: Premium styling files.

## 📄 License

MIT
