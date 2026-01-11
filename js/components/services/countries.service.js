class CountriesService {

  constructor() {
    this.baseUrl = 'https://restcountries.com/v3.1';
  }

  async getCountriesByRegion(region) {
    try {
      const response = await fetch(`${this.baseUrl}/region/${region}`);
      if (!response.ok) {
        throw new Error(`Error al obtener países: ${response.statusText}`);
      }

      const data = await response.json();
      return data;
      
    } catch (error) {
      console.error("Error en CountryService:", error);
      throw error;
    }
  }
}

export const countriesService = new CountriesService();