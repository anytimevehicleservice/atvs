import React, { useState, useEffect } from 'react';
import { User, Package, Settings, LogOut, Calendar, MapPin, Shield, Loader2, Save, CheckCircle, Lock, Car, Clock, ChevronRight } from 'lucide-react';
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

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPasswordData({
            ...passwordData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdatePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setUpdateMessage({ type: 'error', text: 'Passwords do not match.' });
            return;
        }

        if (passwordData.newPassword.length < 6) {
            setUpdateMessage({ type: 'error', text: 'Password must be at least 6 characters.' });
            return;
        }

        setLoading(true);
        setUpdateMessage(null);

        try {
            const { error } = await supabase.auth.updateUser({
                password: passwordData.newPassword
            });

            if (error) throw error;

            setUpdateMessage({ type: 'success', text: 'Password updated successfully.' });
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
    let loyaltyColorClass = 'text-amber-800';

    if (totalBookingsCount > 9) {
        loyaltyStatus = 'Gold';
        loyaltyColorClass = 'text-amber-500';
    } else if (totalBookingsCount >= 3) {
        loyaltyStatus = 'Silver';
        loyaltyColorClass = 'text-stone-400';
    }

    const formatDate = (dateStr: string) => {
        if (!dateStr) return 'TBD';
        return new Date(dateStr).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const bookings = rawBookings.map((b, index) => {
        const vehicle = MOCK_VEHICLES.find(v => v.id === b.vehicle_id);
        return {
            id: `BK-${1000 + index}`,
            vehicle: vehicle ? vehicle.model : b.vehicle_model || 'Unknown Vehicle',
            subCategory: b.sub_category,
            fromDate: b.from_date,
            toDate: b.to_date,
            createdAt: b.created_at,
            message: b.message,
            image: vehicle ? vehicle.imageUrl : 'https://res.cloudinary.com/dolg49ujj/image/upload/v1766657684/bus_bssobv.jpg'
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
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-6 border border-stone-200 shadow-sm relative overflow-hidden group animate-scale-in animation-delay-300">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-2">Total Trips</p>
                                <p className="text-3xl font-serif text-stone-900">{totalBookingsCount}</p>
                            </div>
                            <div className="bg-white p-6 border border-stone-200 shadow-sm relative overflow-hidden group animate-scale-in animation-delay-400">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-2">Member Since</p>
                                <p className="text-3xl font-serif text-stone-900">{memberSinceYear}</p>
                            </div>
                            <div className="bg-white p-6 border border-stone-200 shadow-sm relative overflow-hidden group animate-scale-in animation-delay-500">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-2">Loyalty Level</p>
                                <p className={`text-3xl font-serif ${loyaltyColorClass}`}>{loyaltyStatus}</p>
                            </div>
                         </div>

                         <div className="bg-white border border-stone-200 shadow-sm">
                             <div className="p-8 border-b border-stone-100 flex justify-between items-center">
                                 <h3 className="font-serif text-2xl text-stone-900">
                                    {activeTab === 'overview' ? 'Recent Reservations' : 
                                     activeTab === 'bookings' ? 'Your Fleet Bookings' :
                                     activeTab === 'settings' ? 'Profile Customization' : 
                                     activeTab === 'security' ? 'Security Settings' : 'Dashboard'}
                                 </h3>
                             </div>
                             
                             <div className="p-8">
                                {activeTab === 'overview' && (
                                    <div className="space-y-6">
                                        {bookings.length > 0 ? (
                                            bookings.slice(0, 2).map((booking, idx) => (
                                                <div key={booking.id} className="flex flex-col md:flex-row items-center p-6 border border-stone-100 hover:border-amber-700 transition-all duration-300 group animate-fade-in" style={{ animationDelay: `${idx * 150}ms` }}>
                                                    <div className="w-full md:w-32 h-20 bg-stone-50 flex items-center justify-center p-2 mb-4 md:mb-0">
                                                        <img src={booking.image} alt={booking.vehicle} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                                                    </div>
                                                    <div className="flex-1 md:ml-8 text-center md:text-left">
                                                        <p className="text-xs font-black uppercase tracking-widest text-amber-700 mb-1">Trip Request {booking.id}</p>
                                                        <h4 className="text-lg font-serif text-stone-900">{booking.vehicle}</h4>
                                                        <p className="text-xs text-stone-500 mt-1 flex items-center justify-center md:justify-start">
                                                            <Calendar className="h-3 w-3 mr-1.5 text-stone-400" />
                                                            {formatDate(booking.fromDate)} — {formatDate(booking.toDate)}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-center py-12">
                                                <Car className="h-10 w-10 text-stone-200 mx-auto mb-4" />
                                                <p className="text-stone-400 font-light italic">No reservation activity found.</p>
                                                <button onClick={() => onNavigate('listing')} className="mt-6 text-amber-700 font-bold uppercase tracking-widest text-[10px] border-b border-amber-700 pb-1">Browse our collection</button>
                                            </div>
                                        )}
                                        {bookings.length > 2 && (
                                            <button onClick={() => setActiveTab('bookings')} className="w-full text-center py-4 text-xs font-black uppercase tracking-[0.2em] text-stone-400 hover:text-stone-900 transition-colors flex items-center justify-center">
                                                View All Trips <ChevronRight className="ml-2 h-3 w-3" />
                                            </button>
                                        )}
                                    </div>
                                )}

                                {activeTab === 'bookings' && (
                                    <div className="space-y-8">
                                        {bookings.length > 0 ? (
                                            bookings.map((booking, idx) => (
                                                <div key={booking.id} className="border border-stone-100 overflow-hidden animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
                                                    <div className="bg-stone-50 px-6 py-4 flex flex-col md:flex-row justify-between items-center border-b border-stone-100">
                                                        <div className="flex items-center mb-2 md:mb-0">
                                                            <span className="bg-stone-900 text-white text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 mr-4">ID: {booking.id}</span>
                                                            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Logged: {formatDate(booking.createdAt)}</span>
                                                        </div>
                                                    </div>
                                                    <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-8 items-center">
                                                        <div className="md:col-span-1 bg-white p-2 flex items-center justify-center">
                                                            <img src={booking.image} alt={booking.vehicle} className="max-w-full h-auto object-contain" />
                                                        </div>
                                                        <div className="md:col-span-3 space-y-4">
                                                            <div>
                                                                <h4 className="text-2xl font-serif text-stone-900">{booking.vehicle}</h4>
                                                                <p className="text-xs text-stone-400 font-bold uppercase tracking-widest mt-1">Class: {booking.subCategory}</p>
                                                            </div>
                                                            <div className="flex flex-wrap gap-6 border-t border-stone-50 pt-4">
                                                                <div>
                                                                    <p className="text-[9px] font-black text-stone-400 uppercase tracking-widest mb-1">Departure</p>
                                                                    <p className="text-sm font-bold text-stone-900">{formatDate(booking.fromDate)}</p>
                                                                </div>
                                                                <div>
                                                                    <p className="text-[9px] font-black text-stone-400 uppercase tracking-widest mb-1">Return</p>
                                                                    <p className="text-sm font-bold text-stone-900">{formatDate(booking.toDate)}</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {booking.message && (
                                                        <div className="px-6 pb-6 pt-2">
                                                            <div className="bg-stone-50 p-4 border-l-2 border-stone-200">
                                                                <p className="text-[9px] font-black text-stone-400 uppercase tracking-widest mb-1">Client Requests</p>
                                                                <p className="text-sm text-stone-600 font-light italic">"{booking.message}"</p>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-center py-24">
                                                <Car className="h-16 w-16 text-stone-100 mx-auto mb-6" />
                                                <h4 className="text-2xl font-serif text-stone-300 mb-2">No Fleet History</h4>
                                                <p className="text-stone-400 font-light max-w-sm mx-auto mb-8 text-sm">You haven't requested any vehicle rentals yet. Explore our elite fleet and book your next journey.</p>
                                                <button onClick={() => onNavigate('listing')} className="bg-stone-900 text-white px-10 py-4 text-xs font-black uppercase tracking-widest hover:bg-amber-700 transition-colors shadow-lg">View Our Fleet</button>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {activeTab === 'settings' && (
                                    <form onSubmit={handleUpdateProfile} className="space-y-8 max-w-2xl animate-fade-in">
                                        {updateMessage && (
                                            <div className={`p-4 text-xs font-bold uppercase tracking-widest flex items-center ${updateMessage.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                                {updateMessage.type === 'success' && <CheckCircle className="h-4 w-4 mr-3" />}
                                                {updateMessage.text}
                                            </div>
                                        )}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="relative group">
                                                <label className="block text-[10px] font-black uppercase tracking-widest text-stone-400 mb-2">First Name</label>
                                                <input name="firstName" value={profileData.firstName} onChange={handleInputChange} className="w-full bg-stone-50 border-b border-stone-200 py-2 focus:outline-none focus:border-stone-900 transition-colors font-bold text-stone-900" />
                                            </div>
                                            <div className="relative group">
                                                <label className="block text-[10px] font-black uppercase tracking-widest text-stone-400 mb-2">Last Name</label>
                                                <input name="lastName" value={profileData.lastName} onChange={handleInputChange} className="w-full bg-stone-50 border-b border-stone-200 py-2 focus:outline-none focus:border-stone-900 transition-colors font-bold text-stone-900" />
                                            </div>
                                            <div className="relative group">
                                                <label className="block text-[10px] font-black uppercase tracking-widest text-stone-400 mb-2">Primary Phone</label>
                                                <input name="phone" value={profileData.phone} onChange={handleInputChange} className="w-full bg-stone-50 border-b border-stone-200 py-2 focus:outline-none focus:border-stone-900 transition-colors font-bold text-stone-900" />
                                            </div>
                                            <div className="relative group">
                                                <label className="block text-[10px] font-black uppercase tracking-widest text-stone-400 mb-2">Email Identity</label>
                                                <input value={profileData.email} disabled className="w-full bg-stone-50/50 border-b border-stone-100 py-2 text-stone-400 cursor-not-allowed font-medium" />
                                            </div>
                                        </div>
                                        <button type="submit" disabled={loading} className="bg-stone-900 text-white px-10 py-4 uppercase text-[10px] font-black tracking-[0.2em] hover:bg-amber-700 transition-all shadow-xl flex items-center justify-center disabled:opacity-50">
                                            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-3" /> : <Save className="h-4 w-4 mr-3" />}
                                            Save Profile
                                        </button>
                                    </form>
                                )}

                                {activeTab === 'security' && (
                                    <form onSubmit={handleUpdatePassword} className="space-y-8 max-w-md animate-fade-in">
                                        {updateMessage && (
                                            <div className={`p-4 text-xs font-bold uppercase tracking-widest flex items-center ${updateMessage.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                                {updateMessage.text}
                                            </div>
                                        )}
                                        <div className="space-y-6">
                                            <div className="relative">
                                                <label className="block text-[10px] font-black uppercase tracking-widest text-stone-400 mb-2">New Password</label>
                                                <input type="password" name="newPassword" value={passwordData.newPassword} onChange={handlePasswordChange} className="w-full bg-stone-50 border-b border-stone-200 py-2 focus:outline-none focus:border-stone-900 transition-colors font-bold text-stone-900" placeholder="••••••••" />
                                            </div>
                                            <div className="relative">
                                                <label className="block text-[10px] font-black uppercase tracking-widest text-stone-400 mb-2">Confirm Password</label>
                                                <input type="password" name="confirmPassword" value={passwordData.confirmPassword} onChange={handlePasswordChange} className="w-full bg-stone-50 border-b border-stone-200 py-2 focus:outline-none focus:border-stone-900 transition-colors font-bold text-stone-900" placeholder="••••••••" />
                                            </div>
                                        </div>
                                        <button type="submit" disabled={loading} className="bg-amber-700 text-white px-10 py-4 uppercase text-[10px] font-black tracking-[0.2em] hover:bg-amber-800 transition-all shadow-xl flex items-center justify-center disabled:opacity-50">
                                            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-3" /> : <Shield className="h-4 w-4 mr-3" />}
                                            Update Password
                                        </button>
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