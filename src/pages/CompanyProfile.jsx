
import React, { useState, useContext } from 'react';
import CompanyContext from '../context/CompanyContext';
import companyApi from '../api/companyApi';

const CompanyProfile = () => {
  const { company, setCompany } = useContext(CompanyContext);
  const [name, setName] = useState(company?.name || '');
  const [themeColor, setThemeColor] = useState(company?.themeColor || '#2563eb');

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const { logoUrl } = await companyApi.uploadLogo(file);
      setCompany({ ...company, logoUrl });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const updatedProfile = { ...company, name, themeColor };
    await companyApi.updateCompanyProfile(updatedProfile);
    setCompany(updatedProfile);
  };

  if (!company) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2>Company Profile</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Company Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label>Theme Color</label>
          <input type="color" value={themeColor} onChange={(e) => setThemeColor(e.target.value)} />
        </div>
        <div>
          <label>Logo</label>
          <input type="file" onChange={handleLogoUpload} />
          <img src={company.logoUrl} alt="Company Logo" style={{ width: 100, height: 100 }} />
        </div>
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default CompanyProfile;
