import React, { useState, useEffect } from 'react';
import { User, Package, Settings, LogOut, Calendar, MapPin, Shield, Loader2, Save, CheckCircle, Lock } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { Session } from '@supabase/supabase-js';
import { MOCK_VEHICLES } from '../constants';

interface AccountProps {
    session: Session;
    onNavigate: (page: string) => void;
}

const Account: React.FC<AccountProps> = ({ session, onNavigate }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [loading, setLoading] = useState(false);
    const [updateMessage, setUpdateMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);
    
    // User Data State
    const user = session.user;
    const meta = user.user_metadata;
    const memberSinceYear = user.created_at ? new Date(user.created_at).getFullYear() : new Date().getFullYear();
    
    const [profileData, setProfileData] = useState({
        firstName: meta.first_name || '',
        lastName: meta.last_name || '',
        email: user.email || '',
        phone: meta.phone || '',
        dob: meta.dob || '',
        country: meta.country || '',
        address: meta.address || ''
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    // Update local state if session metadata changes (e.g. after a save)
    useEffect(() => {
        setProfileData({
            firstName: meta.first_name || '',
            lastName: meta.last_name || '',
            email: user.email || '',
            phone: meta.phone || '',
            dob: meta.dob || '',
            country: meta.country || '',
            address: meta.address || ''
        });
    }, [meta, user.email]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        onNavigate('home');
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setProfileData({
            ...profileData,
            [e.target.name]: e.target.value
        });
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPasswordData({
            ...passwordData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setUpdateMessage(null);

        try {
            const { error } = await supabase.auth.updateUser({
                data: {
                    first_name: profileData.firstName,
                    last_name: profileData.lastName,
                    phone: profileData.phone,
                    dob: profileData.dob,
                    country: profileData.country,
                    address: profileData.address
                }
            });

            if (error) throw error;

            setUpdateMessage({ type: 'success', text: 'Profile updated successfully.' });
            setTimeout(() => setUpdateMessage(null), 3000);
        } catch (error: any) {
            setUpdateMessage({ type: 'error', text: error.message });
        } finally {
            setLoading(false);
        }
    };

    const handleUpdatePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setUpdateMessage(null);

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setUpdateMessage({ type: 'error', text: "New passwords do not match." });
            setLoading(false);
            return;
        }

        try {
            const { error: updateError } = await supabase.auth.updateUser({
                password: passwordData.newPassword
            });

            if (updateError) throw updateError;

            setUpdateMessage({ type: 'success', text: "Password updated successfully." });
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setTimeout(() => setUpdateMessage(null), 3000);
        } catch (error: any) {
            setUpdateMessage({ type: 'error', text: error.message });
        } finally {
            setLoading(false);
        }
    };

    const rawBookings = (meta.booking as any[]) || [];
    const totalBookingsCount = rawBookings.length;

    let loyaltyStatus = 'Bronze';
    let loyaltyDiscount = '0%';
    let loyaltyColorClass = 'text-amber-800';

    if (totalBookingsCount > 9) {
        loyaltyStatus = 'Gold';
        loyaltyDiscount = '5%';
        loyaltyColorClass = 'text-amber-500';
    } else if (totalBookingsCount >= 3) {
        loyaltyStatus = 'Silver';
        loyaltyDiscount = '3%';
        loyaltyColorClass = 'text-stone-400';
    }

    const bookings = rawBookings.map((b, index) => {
        const vehicle = MOCK_VEHICLES.find(v => v.id === b.vehicle_id);

        return {
            id: `BK-${1000 + index}`,
            vehicle: vehicle ? vehicle.model : b.vehicle_model || 'Unknown Vehicle',
            subCategory: b.sub_category,
            dates: b.from_date && b.to_date ? `${b.from_date} - ${b.to_date}` : 'Dates not set',
            total: 'Contact Support',
            image: vehicle ? vehicle.imageUrl : 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
        };
    }).reverse();

    const initials = (profileData.firstName?.[0] || user.email?.[0] || 'U').toUpperCase();

    return (
        <div className="pt-32 pb-24 min-h-screen bg-stone-50 animate-fade-in">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12 animate-fade-in-up">
                     <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-2 block">My Dashboard</span>
                     <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Welcome, {profileData.firstName || 'Traveler'}</h1>
                     <p className="text-stone-500 font-light max-w-2xl">Manage your profile, view upcoming trips, and update your preferences for a seamless journey.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Sidebar */}
                    <div className="lg:col-span-3 animate-fade-in-up animation-delay-100">
                         <div className="bg-white border border-stone-200 shadow-sm sticky top-32">
                             <div className="p-6 border-b border-stone-100 flex items-center space-x-4">
                                 <div className="h-12 w-12 rounded-full bg-stone-900 text-white flex items-center justify-center font-serif text-xl">
                                     {initials}
                                 </div>
                                 <div className="overflow-hidden">
                                     <p className="font-bold text-stone-900 text-sm truncate">{profileData.firstName} {profileData.lastName}</p>
                                     <p className="text-xs text-stone-500 truncate">{user.email}</p>
                                 </div>
                             </div>
                             <nav className="p-2 space-y-1">
                                 <button 
                                    onClick={() => setActiveTab('overview')}
                                    className={`w-full flex items-center space-x-3 px-4 py-3 text-sm font-bold rounded-md transition-colors ${activeTab === 'overview' ? 'bg-stone-100 text-stone-900' : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'}`}
                                 >
                                     <User className="h-4 w-4" />
                                     <span>Overview</span>
                                 </button>
                                 <button 
                                    onClick={() => setActiveTab('bookings')}
                                    className={`w-full flex items-center space-x-3 px-4 py-3 text-sm font-bold rounded-md transition-colors ${activeTab === 'bookings' ? 'bg-stone-100 text-stone-900' : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'}`}
                                 >
                                     <Package className="h-4 w-4" />
                                     <span>Bookings</span>
                                 </button>
                                 <button 
                                    onClick={() => setActiveTab('settings')}
                                    className={`w-full flex items-center space-x-3 px-4 py-3 text-sm font-bold rounded-md transition-colors ${activeTab === 'settings' ? 'bg-stone-100 text-stone-900' : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'}`}
                                 >
                                     <Settings className="h-4 w-4" />
                                     <span>Profile Settings</span>
                                 </button>
                                 <button 
                                    onClick={() => setActiveTab('security')}
                                    className={`w-full flex items-center space-x-3 px-4 py-3 text-sm font-bold rounded-md transition-colors ${activeTab === 'security' ? 'bg-stone-100 text-stone-900' : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'}`}
                                 >
                                     <Lock className="h-4 w-4" />
                                     <span>Change Password</span>
                                 </button>
                                 <div className="border-t border-stone-100 my-2 pt-2"></div>
                                 <button 
                                    onClick={handleLogout}
                                    className="w-full flex items-center space-x-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                 >
                                     <LogOut className="h-4 w-4" />
                                     <span>Sign Out</span>
                                 </button>
                             </nav>
                         </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-9 space-y-8 animate-fade-in-up animation-delay-200">
                        {/* Stats */}
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-6 border border-stone-200 shadow-sm relative overflow-hidden group animate-scale-in animation-delay-300">
                                <p className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Total Bookings</p>
                                <p className="text-3xl font-serif text-stone-900">{totalBookingsCount}</p>
                            </div>
                            <div className="bg-white p-6 border border-stone-200 shadow-sm relative overflow-hidden group animate-scale-in animation-delay-400">
                                <p className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Member Since</p>
                                <p className="text-3xl font-serif text-stone-900">{memberSinceYear}</p>
                            </div>
                            <div className="bg-white p-6 border border-stone-200 shadow-sm relative overflow-hidden group animate-scale-in animation-delay-500">
                                <p className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Loyalty Status</p>
                                <p className={`text-3xl font-serif ${loyaltyColorClass}`}>{loyaltyStatus}</p>
                            </div>
                         </div>

                         {/* Content based on tab */}
                         <div className="bg-white border border-stone-200 shadow-sm animate-fade-in animation-delay-400">
                             <div className="p-6 border-b border-stone-100 flex justify-between items-center">
                                 <h3 className="font-serif text-xl text-stone-900">
                                    {activeTab === 'overview' ? 'Recent Activity' : 
                                     activeTab === 'settings' ? 'Profile Settings' : 
                                     activeTab === 'security' ? 'Change Password' : 
                                     activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                                 </h3>
                             </div>
                             
                             <div className="p-6">
                                {activeTab === 'overview' && (
                                    <div className="space-y-4">
                                        {bookings.length > 0 ? (
                                            bookings.slice(0, 3).map((booking, idx) => (
                                                <div key={booking.id} className="p-4 border border-stone-100 hover:border-amber-700 transition-colors animate-fade-in" style={{ animationDelay: `${500 + idx * 100}ms` }}>
                                                    <p className="font-bold">{booking.vehicle}</p>
                                                    <p className="text-sm text-stone-500">{booking.dates}</p>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-stone-500 italic">No recent activity.</p>
                                        )}
                                    </div>
                                )}
                                {activeTab === 'settings' && (
                                    <form onSubmit={handleUpdateProfile} className="space-y-4 animate-fade-in">
                                        <div className="grid grid-cols-2 gap-4">
                                            <input name="firstName" value={profileData.firstName} onChange={handleInputChange} placeholder="First Name" className="p-2 border-b border-stone-300 w-full" />
                                            <input name="lastName" value={profileData.lastName} onChange={handleInputChange} placeholder="Last Name" className="p-2 border-b border-stone-300 w-full" />
                                        </div>
                                        <button type="submit" className="bg-stone-900 text-white px-6 py-2 uppercase text-xs font-bold tracking-widest">Update Profile</button>
                                    </form>
                                )}
                             </div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Account;