import axios from 'axios';

// API base URL from the project specification
const BASE_URL = 'http://skunkworks.ignitesol.com:8000';

class ApiService {
  constructor() {
    this.client = axios.create({
      baseURL: BASE_URL,
      timeout: 15000,
    });
  }

  // Fetch books with image filter and pagination fix
  async getBooks(params = {}) {
    try {
      const queryParams = {
        ...params,
        mime_type: 'image/' 
      };

      const response = await this.client.get('/books', { params: queryParams });
      
      // Fix pagination URLs returned by API
      if (response.data.next) {
        response.data.next = this.fixPaginationUrl(response.data.next);
      }
      if (response.data.previous) {
        response.data.previous = this.fixPaginationUrl(response.data.previous);
      }
      
      return response.data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  fixPaginationUrl(url) {
    if (url && url.includes('localhost')) {
      return url.replace(/http:\/\/localhost:8005/, BASE_URL);
    }
    return url;
  }

  // Get books by genre
  async getBooksByGenre(genre, page = null) {
    if (page) return this.getBooksFromUrl(page);
    return this.getBooks({ topic: genre });
  }

  // Search books within genre
  async searchBooks(genre, searchTerm) {
    return this.getBooks({ 
      topic: genre, 
      search: searchTerm 
    });
  }

  // Handle pagination URLs
  async getBooksFromUrl(url) {
    try {
      const fixedUrl = this.fixPaginationUrl(url);
      const response = await axios.get(fixedUrl);
      
      if (response.data.next) response.data.next = this.fixPaginationUrl(response.data.next);
      if (response.data.previous) response.data.previous = this.fixPaginationUrl(response.data.previous);
      
      return response.data;
    } catch (error) {
      console.error('Pagination Error:', error);
      throw error;
    }
  }
}

export default new ApiService();