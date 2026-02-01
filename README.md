# Hono SSR Hydration Example

This project demonstrates Server-Side Rendering (SSR) with client-side hydration using Hono and Bun. It showcases an "islands" architecture approach where interactive components (islands) are hydrated on the client-side, while the rest of the page is rendered on the server.

## Features

*   **Server-Side Rendering (SSR):** Pages are rendered on the server for faster initial loads and improved SEO.
*   **Client-Side Hydration:** Interactive components are selectively hydrated on the client-side, making them interactive after the initial SSR.
*   **Hono Framework:** Utilizes the lightweight and fast Hono web framework.
*   **Bun Runtime:** Leverages Bun for a fast development and runtime experience.
*   **Static File Serving:** Serves static assets efficiently.

## Technologies Used

*   [Hono](https://hono.dev/) - Web framework for the Edge
*   [Bun](https://bun.sh/) - Fast all-in-one JavaScript runtime
*   JavaScript

## Installation

To get this project up and running, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/hono-ssr-hydration.git
    cd hono-ssr-hydration
    ```

2.  **Install dependencies:**
    This project uses Bun as its package manager.
    ```bash
    bun install
    ```

## Running the Project

To run the project in development mode:

```bash
bun dev
```

This will start the Hono server with hot-reloading using `bun --watch`. The application will be accessible at `http://localhost:3000`.

To build the client-side assets for hydration:

```bash
bun build.js 
```
(Note: The `dev` script already includes the client build step implicitly, so you typically only need `bun dev` for development.)

## Project Structure

```
.
├── public/                  # Static assets served by the Hono app
│   └── static/
│       ├── bundle.js        # Client-side JavaScript bundle
│       └── style.css        # Global styles
├── src/
│   ├── client-main.js       # Client-side entry point for hydration
│   ├── server.js            # Hono server setup and routing
│   ├── components/          # Reusable UI components
│   │   └── Layout.js
│   ├── islands/             # Interactive components to be hydrated
│   │   ├── Counter/
│   │   │   ├── client.js    # Client-side hydration logic for Counter
│   │   │   └── index.js     # Server-side rendering logic for Counter
│   │   ├── Search/
│   │   └── Stock/
│   │       ├── client.js    # Client-side hydration logic for Stock
│   │       └── index.js     # Server-side rendering logic for Stock
│   └── routes/              # Route definitions
│       └── home.js          # Home page route
├── build.js                 # Script to build client-side assets
├── package.json             # Project metadata and scripts
├── tsconfig.json            # TypeScript configuration
└── bun.lockb                # Bun lockfile
```

## Contributing

Feel free to open issues or pull requests.

## License

This project is open source and available under the [MIT License](LICENSE).
