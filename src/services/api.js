const BASE_URL = 'https://demohotelsapi.pythonanywhere.com';

/**
 * Helper to build query parameters
 */
function buildQueryString(params) {
  if (!params) return '';
  const searchParams = new URLSearchParams();
  
  Object.keys(params).forEach(key => {
    if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
      searchParams.append(key, params[key]);
    }
  });
  
  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
}

export const api = {
  /**
   * GET /hotels/ with filters, search, pagination, and sorting
   */
  async getHotels(params = {}) {
    const query = buildQueryString(params);
    const response = await fetch(`${BASE_URL}/hotels/${query}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch hotels: ${response.statusText}`);
    }
    return response.json(); // returns { status, count, returned, message, data: [...] }
  },

  /**
   * GET /hotels/<id>/
   */
  async getHotel(id) {
    const response = await fetch(`${BASE_URL}/hotels/${id}/`);
    if (!response.ok) {
      throw new Error(`Failed to fetch hotel details: ${response.statusText}`);
    }
    return response.json(); // returns { status, message, data: {...} }
  },

  /**
   * POST /hotels/
   */
  async createHotel(hotelData) {
    const response = await fetch(`${BASE_URL}/hotels/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(hotelData),
    });
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.message || `Failed to create hotel: ${response.statusText}`);
    }
    return response.json();
  },

  /**
   * PUT /hotels/<id>/
   */
  async updateHotel(id, hotelData) {
    const response = await fetch(`${BASE_URL}/hotels/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(hotelData),
    });
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.message || `Failed to update hotel: ${response.statusText}`);
    }
    return response.json();
  },

  /**
   * DELETE /hotels/<id>/
   */
  async deleteHotel(id) {
    const response = await fetch(`${BASE_URL}/hotels/${id}/`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.message || `Failed to delete hotel: ${response.statusText}`);
    }
    return response.json(); // some APIs return a confirmation message
  }
};
