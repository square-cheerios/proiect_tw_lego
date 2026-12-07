# AI Log — Stage 10: MariaDB and full CRUD

## Objective

Replace the in-memory Express backend with persistent MariaDB storage and complete the CRUD functionality of BrickStore.

## AI assistance

ChatGPT was used to assist with:

- Understanding the Stage 10 requirements.
- Configuring Docker Compose and MariaDB.
- Designing the relational database schema.
- Migrating the original twelve LEGO sets into SQL.
- Implementing the database connection pool.
- Rewriting REST API routes using parameterized SQL queries.
- Implementing LEFT JOIN queries and category management.
- Adapting server-side validation.
- Refactoring the existing form for both creation and editing.
- Updating the inventory and product detail pages.
- Preserving existing CSS Modules and gallery functionality.
- Updating automated testing configuration.
- Preparing persistence and security tests.
- Preparing project documentation.

## Implementation decisions

The database contains three tables: users, categories and legoSets.

A demonstration user is used until authentication is introduced in Stage 11.

The original LEGO inventory, product descriptions, prices, image paths and building instruction links were preserved. A temporary test product was excluded from the initial database.

Product categories are stored in a separate relational table and retrieved through LEFT JOIN queries.

The existing React form was adapted for both adding and editing products.

## Problems encountered and solutions

### Missing backend dependencies

The Express server initially failed to start because dotenv was not installed.

The issue was resolved by installing mysql2 and dotenv in the backend directory.

### Backend root route

Accessing localhost:3001 returned a route-not-found response. This was expected because no root endpoint was defined.

The connection was verified using the health endpoint and the inventory API.

### Frontend integration

The existing components were adapted to support relational categories and editing while preserving the original design and automated testing attributes.

## Verification

The student tested:

- MariaDB connectivity.
- REST API endpoints.
- Product creation and modification.
- Availability updates and deletion.
- Category selection.
- Data persistence after server restart.
- Data persistence after container restart.
- Foreign key validation.
- Protection against SQL injection.
- ESLint and production build.

## Final result

BrickStore uses persistent MariaDB storage and supports complete CRUD operations through the React interface.

The application is prepared for user authentication and authorization in Stage 11.# AI Log — Stage 10: MariaDB and full CRUD

## Objective

Replace the in-memory Express backend with persistent MariaDB storage and complete the CRUD functionality of BrickStore.

## AI assistance

ChatGPT was used to assist with:

- Understanding the Stage 10 requirements.
- Configuring Docker Compose and MariaDB.
- Designing the relational database schema.
- Migrating the original twelve LEGO sets into SQL.
- Implementing the database connection pool.
- Rewriting REST API routes using parameterized SQL queries.
- Implementing LEFT JOIN queries and category management.
- Adapting server-side validation.
- Refactoring the existing form for both creation and editing.
- Updating the inventory and product detail pages.
- Preserving existing CSS Modules and gallery functionality.
- Updating automated testing configuration.
- Preparing persistence and security tests.
- Preparing project documentation.

## Implementation decisions

The database contains three tables: users, categories and legoSets.

A demonstration user is used until authentication is introduced in Stage 11.

The original LEGO inventory, product descriptions, prices, image paths and building instruction links were preserved. A temporary test product was excluded from the initial database.

Product categories are stored in a separate relational table and retrieved through LEFT JOIN queries.

The existing React form was adapted for both adding and editing products.

## Problems encountered and solutions

### Missing backend dependencies

The Express server initially failed to start because dotenv was not installed.

The issue was resolved by installing mysql2 and dotenv in the backend directory.

### Backend root route

Accessing localhost:3001 returned a route-not-found response. This was expected because no root endpoint was defined.

The connection was verified using the health endpoint and the inventory API.

### Frontend integration

The existing components were adapted to support relational categories and editing while preserving the original design and automated testing attributes.

## Verification

The student tested:

- MariaDB connectivity.
- REST API endpoints.
- Product creation and modification.
- Availability updates and deletion.
- Category selection.
- Data persistence after server restart.
- Data persistence after container restart.
- Foreign key validation.
- Protection against SQL injection.
- ESLint and production build.

## Final result

BrickStore uses persistent MariaDB storage and supports complete CRUD operations through the React interface.

The application is prepared for user authentication and authorization in Stage 11.