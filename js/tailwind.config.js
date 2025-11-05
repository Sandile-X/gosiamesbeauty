// Tailwind CSS Configuration for Gosiame's Beauty Glam
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                'playfair': ['Playfair Display', 'serif'],
                'poppins': ['Poppins', 'sans-serif'],
            },
            colors: {
                'pink': {
                    50: '#FDF2F8',
                    100: '#FCE7F3',
                    200: '#FBCFE8',
                    300: '#F9A8D4',
                    400: '#F472B6',
                    500: '#EC4899',
                    600: '#DB2777',
                    700: '#BE185D',
                    800: '#9D174D'
                },
                'charcoal': {
                    50: '#F8F8F8',
                    100: '#E5E5E5',
                    200: '#CCCCCC',
                    300: '#999999',
                    400: '#666666',
                    500: '#333333',
                    600: '#2A2A2A',
                    700: '#1F1F1F',
                    800: '#1C1C1C',
                    900: '#0F0F0F'
                },
                'rose': {
                    50: '#FDF2F8',
                    100: '#FCE7F3',
                    200: '#FBCFE8',
                    300: '#F9A8D4',
                    400: '#F472B6',
                    500: '#EC4899',
                    600: '#DB2777'
                }
            },
            animation: {
                'fade-in-up': 'fadeInUp 0.8s ease-out',
                'fade-in-right': 'fadeInRight 0.8s ease-out 0.2s both',
                'float': 'float 3s ease-in-out infinite',
                'glow': 'glow 2s ease-in-out infinite alternate'
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                fadeInRight: {
                    '0%': { opacity: '0', transform: 'translateX(30px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' }
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' }
                },
                glow: {
                    '0%': { boxShadow: '0 0 5px rgba(244, 114, 182, 0.3)' },
                    '100%': { boxShadow: '0 0 20px rgba(244, 114, 182, 0.6)' }
                }
            }
        }
    }
};