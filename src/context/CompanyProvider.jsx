
import React, { createContext, useState, useEffect } from 'react';
import companyApi from '../api/companyApi';

const CompanyContext = createContext();

export const CompanyProvider = ({ children }) => {
  const [company, setCompany] = useState(null);

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const data = await companyApi.getCompanyProfile();
        setCompany(data);
      } catch (error) {
        console.error('Failed to fetch company profile', error);
      }
    };

    const token = localStorage.getItem('token');

    if (token) {
      fetchCompany();
    }
  }, []);

  useEffect(() => {
    if (company) {
      document.documentElement.style.setProperty('--brand-color', company.themeColor);
    }
  }, [company]);

  return (
    <CompanyContext.Provider value={{ company, setCompany }}>
      {children}
    </CompanyContext.Provider>
  );
};

export default CompanyContext;
