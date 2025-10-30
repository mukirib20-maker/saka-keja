import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import { Home, Building, Loader } from 'lucide-react';

const RoleSelection = () => {
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Choose Role | Saka Keja - House Hunting Solutions';
  }, []);

  const handleRoleSelect = async (role) => {
    setSelectedRole(role);
    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate('/login');
        return;
      }

      // Update user role in profiles table
      const { error } = await supabase
        .from('profiles')
        .update({ role })
        .eq('id', user.id);

      if (error) {
        console.error('Error updating role:', error);
        return;
      }

      // Redirect based on role
      if (role === 'tenant') {
        navigate('/home');
      } else if (role === 'lessor') {
        navigate('/id-upload');
      }
    } catch (error) {
      console.error('Error selecting role:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md transform animate-slide-up">
        {/* Header - REMOVED BLUE BACKGROUND */}
        <div className="bg-white p-6 text-center border-b border-gray-200 rounded-t-2xl">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <img 
              src="https://i.postimg.cc/3J5tKCDB/Chat-GPT-Image-Oct-30-2025-12-30-40-PM-removebg-preview.png" 
              alt="Saka Keja - House Hunting Solutions"
              className="w-10 h-10"
            />
            <div className="text-left">
              <h1 className="text-xl font-bold">
                <span className="text-orange-500">Saka</span>
                <span className="text-yellow-500">Keja</span>
              </h1>
            </div>
          </div>
          <h2 className="text-xl font-semibold text-gray-900">I want to...</h2>
          <p className="text-gray-600 text-sm mt-1">Choose how you'll use Saka Keja</p>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-8">
              <Loader className="w-8 h-8 animate-spin text-blue-600 mb-4" />
              <p className="text-gray-600">Setting up your account...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {/* Tenant Card */}
              <button
                onClick={() => handleRoleSelect('tenant')}
                disabled={loading}
                className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none text-left group"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg group-hover:bg-blue-200 transition-colors duration-200">
                    <Home className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg mb-1">Find a Property</h3>
                    <p className="text-gray-600 text-sm">
                      Browse available rentals and contact property owners
                    </p>
                  </div>
                </div>
              </button>

              {/* Lessor Card */}
              <button
                onClick={() => handleRoleSelect('lessor')}
                disabled={loading}
                className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none text-left group"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg group-hover:bg-blue-200 transition-colors duration-200">
                    <Building className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg mb-1">List My Property</h3>
                    <p className="text-gray-600 text-sm">
                      Upload properties and connect with tenants
                    </p>
                  </div>
                </div>
              </button>
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">
              You can change this later in your profile settings
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;