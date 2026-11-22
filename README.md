# Fedagora

## What is Fedagora?

Fedagora is a decentralized messaging application designed to run on self-hosted instances.

Each instance can be independently hosted and customized, allowing users to build their own messaging environments. Fedagora also provides an API with hooks that allow developers to extend server functionality and implement custom behavior using JavaScript.

The goal of Fedagora is to provide a flexible, extensible and decentralized messaging infrastructure that gives server administrators full control over their instances.

## Technical Stack

Fedagora is built using the following technologies:

- **TypeScript** – Main programming language.
- **Express.js** – Used to build the REST API.
- **ws** – Used to implement the WebSocket API.
- **PGlite** – Used for data persistence.
- **Electron** – Used to provide a graphical management interface for server instances.

## Build and Test Instructions

### Installation

Install the project dependencies:

```bash
npm install
```

### Run the application

Start the application locally:

```bash
npm run start
```

### Build the application

Generate an executable version of the application:

```bash
npm run build
```

## License

Fedagora is licensed under the **MIT License**.

You are free to use, copy, modify, merge, publish, distribute, sublicense, and sell copies of the software.

This license allows both personal and commercial use, including the creation and distribution of modified versions and independent server variants.

Redistributed copies or substantial portions of the software must retain the original copyright notice and license.

See the [LICENSE](LICENSE) file for the full license text.