/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#1677ff',
                secondary: '#001529',
            },
        },
    },
    plugins: [],
    corePlugins: {
        preflight: false, // Avoid conflict with Ant Design
    },
}
