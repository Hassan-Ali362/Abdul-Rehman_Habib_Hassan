import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, CardContent, Avatar, Chip, Fab } from '@mui/material';
import { TrendingUp, AccountBalance, LocationOn, CalendarToday, Email, CheckCircle, Grass, Mic } from '@mui/icons-material';
import API from '../utils/api';
import PakistanMap from '../components/PakistanMap';
import WeatherCard from '../components/WeatherCard';
import AICard from '../components/AICard';
import Sidebar from '../components/Sidebar';
import VoiceAssistant from '../components/VoiceAssistant';

export default function FarmerDashboard({ user }) {
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [voiceAssistantOpen, setVoiceAssistantOpen] = useState(false);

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
        <div className="max-w-7xl mx-auto">
          {/* Enhanced Farmer Information Card */}
          <div className="rounded-3xl shadow-2xl p-8 mb-8 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #A7F3D0 100%)' }}>
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-green/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-green/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-6">
                  <Avatar 
                    sx={{ 
                      width: 100, 
                      height: 100, 
                      bgcolor: '#FCD34D',
                      fontSize: '3rem',
                      border: '4px solid white',
                      boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
                    }}
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </Avatar>
                  <div>
                    <h1 className="text-5xl font-bold mb-2 flex items-center gap-3" style={{ color: '#042E25' }}>
                      Welcome back, {user.name}! 🌾
                    </h1>
                    <div className="flex gap-3 mt-3">
                      <Chip 
                        label={user.role.toUpperCase()} 
                        sx={{ 
                          bgcolor: '#FCD34D', 
                          color: '#000', 
                          fontWeight: 'bold',
                          fontSize: '0.9rem',
                          px: 1
                        }} 
                      />
                      <Chip 
                        icon={<CheckCircle sx={{ color: '#34D399 !important' }} />}
                        label="Verified Farmer" 
                        sx={{ 
                          bgcolor: '#D1FAE5', 
                          color: '#042E25', 
                          fontWeight: 'bold',
                          fontSize: '0.9rem'
                        }} 
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Farmer Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 border border-green/20 shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <LocationOn sx={{ color: '#F59E0B', fontSize: 28 }} />
                    <h3 className="font-semibold text-lg" style={{ color: '#042E25' }}>Region</h3>
                  </div>
                  <p className="text-xl font-bold" style={{ color: '#042E25' }}>{user.region || 'Punjab'}</p>
                  <p className="text-gray-600 text-sm mt-1">Primary farming location</p>
                </div>

                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 border border-green/20 shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Email sx={{ color: '#3B82F6', fontSize: 28 }} />
                    <h3 className="font-semibold text-lg" style={{ color: '#042E25' }}>Email</h3>
                  </div>
                  <p className="text-lg font-medium" style={{ color: '#042E25' }}>{user.email}</p>
                  <p className="text-gray-600 text-sm mt-1">Contact information</p>
                </div>

                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 border border-green/20 shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <CalendarToday sx={{ color: '#10B981', fontSize: 28 }} />
                    <h3 className="font-semibold text-lg" style={{ color: '#042E25' }}>Member Since</h3>
                  </div>
                  <p className="text-xl font-bold" style={{ color: '#042E25' }}>Nov 2024</p>
                  <p className="text-gray-600 text-sm mt-1">Active member</p>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center bg-white/40 rounded-xl py-4 border border-green/10">
                  <p className="text-4xl font-bold" style={{ color: '#F59E0B' }}>24</p>
                  <p className="text-gray-700 text-sm mt-1">Price Entries</p>
                </div>
                <div className="text-center bg-white/40 rounded-xl py-4 border border-green/10">
                  <p className="text-4xl font-bold" style={{ color: '#3B82F6' }}>12</p>
                  <p className="text-gray-700 text-sm mt-1">Crops Tracked</p>
                </div>
                <div className="text-center bg-white/40 rounded-xl py-4 border border-green/10">
                  <p className="text-4xl font-bold" style={{ color: '#10B981' }}>8</p>
                  <p className="text-gray-700 text-sm mt-1">AI Insights</p>
                </div>
              </div>
            </div>
          </div>

          {/* Weather & AI Insights - Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <WeatherCard />
            <AICard />
          </div>

          {/* Quick Actions - Full Width */}
          <Card sx={{ borderRadius: '24px', boxShadow: 3, mb: 8, background: 'linear-gradient(135deg, #ffffff 0%, #D1FAE5 100%)' }}>
            <CardContent sx={{ p: 4 }}>
              <h3 className="text-3xl font-bold mb-6 text-gray-900 flex items-center gap-2">
                <TrendingUp sx={{ fontSize: 36 }} /> Quick Actions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link to="/farm-tracking" className="block">
                  <Button 
                    fullWidth 
                    variant="contained" 
                    size="large" 
                    startIcon={<Grass />}
                    sx={{ 
                      bgcolor: '#10B981', 
                      color: '#fff',
                      '&:hover': { bgcolor: '#059669' }, 
                      borderRadius: '16px',
                      py: 2.5,
                      fontSize: '1.1rem',
                      fontWeight: 'bold'
                    }}
                  >
                    My Farm Tracking
                  </Button>
                </Link>
                <Link to="/price-tracking" className="block">
                  <Button 
                    fullWidth 
                    variant="outlined" 
                    size="large" 
                    startIcon={<TrendingUp />}
                    sx={{ 
                      borderColor: '#10B981', 
                      color: '#10B981',
                      borderWidth: 2,
                      '&:hover': { 
                        borderColor: '#059669',
                        bgcolor: 'rgba(16, 185, 129, 0.1)',
                        borderWidth: 2
                      },
                      borderRadius: '16px',
                      py: 2.5,
                      fontSize: '1.1rem',
                      fontWeight: 'bold'
                    }}
                  >
                    Price Center
                  </Button>
                </Link>
                <Link to="/loans" className="block">
                  <Button 
                    fullWidth 
                    variant="outlined" 
                    size="large"
                    startIcon={<AccountBalance />}
                    sx={{ 
                      borderColor: '#10B981', 
                      color: '#10B981',
                      borderWidth: 2,
                      '&:hover': { 
                        borderColor: '#059669',
                        bgcolor: 'rgba(16, 185, 129, 0.1)',
                        borderWidth: 2
                      },
                      borderRadius: '16px',
                      py: 2.5,
                      fontSize: '1.1rem',
                      fontWeight: 'bold'
                    }}
                  >
                    Loan Schemes
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Pakistan Map */}
          <PakistanMap />
        </div>
      </div>

      {/* Voice Assistant FAB */}
      <Fab
        color="primary"
        aria-label="voice assistant"
        onClick={() => setVoiceAssistantOpen(true)}
        sx={{
          position: 'fixed',
          bottom: 32,
          right: 32,
          bgcolor: '#3B82F6',
          '&:hover': { bgcolor: '#2563EB' },
          width: 64,
          height: 64,
          boxShadow: '0 8px 16px rgba(59, 130, 246, 0.4)'
        }}
      >
        <Mic sx={{ fontSize: 32 }} />
      </Fab>

      {/* Voice Assistant Dialog */}
      <VoiceAssistant 
        open={voiceAssistantOpen} 
        onClose={() => setVoiceAssistantOpen(false)}
      />
    </div>
  );
}
