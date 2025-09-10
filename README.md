# Jules Clone Project

This repository contains an identical clone of the [Jules website](https://jules.google/), built as a school project. The goal was to recreate the original website's design, functionality, and user experience with 100% accuracy.

## Features

- **Pixel-Perfect Design**: Replicated the unique visual style, including custom ASCII art, pixel graphics, and color scheme.
- **Responsive Layout**: Ensures optimal viewing and interaction across various devices and screen sizes.
- **Interactive Sections**: Implemented all dynamic elements and sections as seen on the original site.
- **Enterprise-Grade Codebase**: Developed using a Next.js template with strict coding standards and best practices, including:
  - TypeScript for type safety
  - Tailwind CSS for utility-first styling
  - Component-based architecture for modularity and reusability
  - Adherence to `.clinerules.md` for code quality, performance, and accessibility.

## Project Structure

The project is structured as a standard Next.js application with a focus on clear separation of concerns:

```
Jules Clone/
├── public/                 # Static assets (images, fonts, etc.)
├── src/
│   ├── app/                # Next.js App Router (pages, layouts, API routes)
│   │   ├── globals.css     # Global Tailwind CSS styles
│   │   ├── layout.tsx      # Root layout component
│   │   └── page.tsx        # Main application page
│   ├── components/         # Reusable UI components
│   │   ├── layout/         # Layout-specific components (Header, Footer)
│   │   └── sections/       # Major page sections (Hero, Code, Features, etc.)
│   ├── lib/                # Utility functions and helpers
│   └── styles/             # Additional styles if needed
├── .clinerules.md          # Custom enterprise coding standards
├── next.config.js          # Next.js configuration
├── package.json            # Project dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Getting Started

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/alicodex/test-jules-clone.git "Jules Clone"
   ```

2. **Navigate to the project directory:**
   ```bash
   cd "Jules Clone"
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

   The application will be accessible at `http://localhost:3000`.

## Contributing

This project is primarily for educational purposes. However, if you find any issues or have suggestions for improvement, feel free to open an issue or submit a pull request.

## License

This project is open-source and available under the MIT License.
