export const colors = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  danger: '#FF3B30',
  warning: '#FF9500',
  info: '#5AC8FA',
  
  background: '#f5f5f5',
  card: '#fff',
  text: '#333',
  textSecondary: '#666',
  border: '#e0e0e0',
  
  dark: {
    background: '#121212',
    card: '#1E1E1E',
    text: '#fff',
    textSecondary: '#999',
    border: '#333',
  },
} as const;

export type ColorTheme = typeof colors;