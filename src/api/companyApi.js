const companyApi = {
  getCompanyProfile: async () => {
    // Mock API call - In production, this should fetch from actual API
    return Promise.resolve({
      name: 'Wildxpro',
      logoUrl: 'https://via.placeholder.com/150',
      themeColor: '#2563eb',
    });
  },
  updateCompanyProfile: async (profile) => {
    // Mock API call
    console.log('Updating company profile:', profile);
    return Promise.resolve(profile);
  },
  uploadLogo: async (file) => {
    // Mock API call
    console.log('Uploading logo:', file.name);
    const url = URL.createObjectURL(file);
    return Promise.resolve({ logoUrl: url });
  },
};

export default companyApi;
