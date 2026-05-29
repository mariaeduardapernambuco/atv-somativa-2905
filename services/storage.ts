import * as SecureStore from 'expo-secure-store';

class SecureStorage {
  private static TOKEN_KEY = 'sessionToken';

  static async setToken(token: string): Promise<void> {
    try {
      await SecureStore.setItemAsync(this.TOKEN_KEY, token);
      console.log('Token saved successfully');
    } catch (error) {
      console.error('Error saving token:', error);
      throw new Error('Failed to save authentication token');
    }
  }

  static async getToken(): Promise<string | null> {
    try {
      const token = await SecureStore.getItemAsync(this.TOKEN_KEY);
      return token;
    } catch (error) {
      console.error('Error getting token:', error);
      return null;
    }
  }

  static async removeToken(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(this.TOKEN_KEY);
      console.log('Token removed successfully');
    } catch (error) {
      console.error('Error removing token:', error);
      throw new Error('Failed to remove authentication token');
    }
  }

  static async hasToken(): Promise<boolean> {
    const token = await this.getToken();
    return token !== null;
  }
}

export default SecureStorage;