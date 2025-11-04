import React, { useState } from 'react';
import { Card, CardContent, Button, Chip } from '@mui/material';
import Sidebar from '../components/Sidebar';

const schemes = [
  { name: 'Kisan Package', org: 'National Bank', type: 'Loan', rate: '5%', eligibility: 'Small farmers', link: 'https://www.nbp.com.pk' },
  { name: 'Agriculture Subsidy', org: 'Government of Pakistan', type: 'Subsidy', rate: 'N/A', eligibility: 'All farmers', link: 'https://www.pakistan.gov.pk' },
  { name: 'Zarai Taraqiati Bank', org: 'ZTBL', type: 'Loan', rate: '6%', eligibility: 'Medium farmers', link: 'https://www.ztbl.com.pk' },
  { name: 'PM Agriculture Scheme', org: 'Federal Government', type: 'Grant', rate: 'N/A', eligibility: 'Registered farmers', link: 'https://www.pakistan.gov.pk' }
];

export default function LoanSchemes() {
  const [sidebarExpanded, setSidebarExpanded] = useState(false);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#ffffff' }}>
      <Sidebar expanded={sidebarExpanded} setExpanded={setSidebarExpanded} />
      
      <div 
        className="transition-all duration-300 min-h-screen p-8"
        style={{ 
          marginLeft: sidebarExpanded ? '280px' : '70px',
          width: sidebarExpanded ? 'calc(100% - 280px)' : 'calc(100% - 70px)'
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
            <h1 className="text-5xl font-bold mb-4 text-blue">💰 Loan & Scheme Center</h1>
            <p className="text-gray-600 text-lg">Explore government and bank programs for farmers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {schemes.map((scheme, i) => (
              <Card key={i} sx={{ borderRadius: '24px', boxShadow: 3, transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-8px)' } }}>
                <CardContent>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-green">{scheme.name}</h3>
                    <Chip label={scheme.type} color={scheme.type === 'Loan' ? 'primary' : 'success'} />
                  </div>
                  <p className="text-gray-700 mb-2"><strong>Organization:</strong> {scheme.org}</p>
                  <p className="text-gray-700 mb-2"><strong>Interest Rate:</strong> {scheme.rate}</p>
                  <p className="text-gray-700 mb-4"><strong>Eligibility:</strong> {scheme.eligibility}</p>
                  <Button variant="contained" fullWidth href={scheme.link} target="_blank" sx={{ bgcolor: '#60A5FA', '&:hover': { bgcolor: '#3B82F6' }, borderRadius: '12px' }}>
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
