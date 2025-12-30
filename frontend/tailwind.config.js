export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js}",
    ],
    theme: {
        extend: {
            colors: {
                income: {
                    50: '#f0fdf4',
                    500: '#22c55e',
                    600: '#16a34a',
                },
                expense: {
                    50: '#fef2f2',
                    500: '#ef4444',
                    600: '#dc2626',
                }
            }
        },
    },
    plugins: [],
}
