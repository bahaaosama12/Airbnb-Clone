# Airbnb Clone — Backend API

A backend-focused Airbnb-style application built with **NestJS**, **TypeScript**, and a modular configuration foundation. This repository is a learning project focused on building a maintainable API and progressively implementing core accommodation-booking workflows.

> 🚧 **Work in progress:** Features are being developed incrementally. This README describes the current project setup and planned scope; it does not claim that all listed roadmap items are implemented.

## Tech Stack

- **Framework:** NestJS
- **Language:** TypeScript
- **Runtime:** Node.js (version specified in `.nvmrc`)
- **Package manager:** pnpm
- **Configuration & validation:** `@nestjs/config`, Joi
- **Testing:** Vitest, Supertest
- **Code quality:** Prettier, Oxlint

## Project Goals

The project is intended to evolve into an API for an accommodation-booking platform, with a focus on backend fundamentals and practical architecture:

- Authentication and account management
- Property and listing management
- Availability and booking workflows
- Validation and error handling
- Database integration and data modeling
- Authorization and business rules

These are development goals and will be updated as implementation progresses.

## Getting Started

### Prerequisites

- Node.js version listed in `.nvmrc`
- pnpm

### Installation

```bash
git clone https://github.com/bahaaosama12/Airbnb-Clone.git
cd Airbnb-Clone
pnpm install
```

### Environment Configuration

Create the appropriate environment file for your local setup and provide the required values. Do not commit credentials or secrets.

### Run the Application

```bash
# Start normally
pnpm start

# Watch mode
pnpm start:dev

# Production build
pnpm build
pnpm start:prod
```

## Quality Checks

```bash
# Unit tests
pnpm test

# End-to-end tests
pnpm test:e2e

# Coverage
pnpm test:cov

# Lint
pnpm lint
```

## Repository Structure

The project follows NestJS conventions and is organized around modules, shared configuration, controllers, services, and supporting components as implementation evolves.

## Roadmap

- [ ] Complete configuration and environment validation
- [ ] Establish database integration and data models
- [ ] Implement authentication and authorization
- [ ] Build property/listing management
- [ ] Implement booking and availability business rules
- [ ] Expand automated tests and API documentation

## Author

**Bahaa Osama**

- GitHub: [@bahaaosama12](https://github.com/bahaaosama12)
