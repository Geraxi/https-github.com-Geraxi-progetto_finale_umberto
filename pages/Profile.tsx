import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { User, Trash2, Save, User as UserIcon, Mail, Shield } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';

const Profile: React.FC = () => {
    const { user, updateUser, deleteAccount } = useAuth();
    const { t } = useLanguage();
    const navigate = useNavigate();
    
    // Local state for editing
    const [name, setName] = useState(user?.name || '');
    
    if (!user) {
        return <Navigate to="/login" />;
    }

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        updateUser({ name });
        alert(t('profile.updateSuccess'));
    };

    const handleDelete = () => {
        if (window.confirm(t('profile.deleteWarning'))) {
            deleteAccount();
            navigate('/');
        }
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <h2 className="fw-bold mb-4">{t('profile.title')}</h2>
                    
                    {/* Edit Profile Card */}
                    <div className="card shadow-sm border-0 mb-5">
                        <div className="card-header bg-white border-0 pt-4 px-4">
                             <h5 className="fw-bold d-flex align-items-center gap-2">
                                <UserIcon className="text-primary" size={20}/>
                                {t('profile.personalInfo')}
                             </h5>
                        </div>
                        <div className="card-body p-4">
                            <form onSubmit={handleSave}>
                                <div className="mb-3">
                                    <label className="form-label text-muted small fw-bold">{t('auth.email')}</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-end-0"><Mail size={16}/></span>
                                        <input 
                                            type="email" 
                                            className="form-control bg-light" 
                                            value={user.email} 
                                            disabled 
                                            title="Email cannot be changed"
                                        />
                                    </div>
                                    <div className="form-text">Email cannot be changed.</div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label text-muted small fw-bold">{t('auth.role')}</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-end-0"><Shield size={16}/></span>
                                        <input 
                                            type="text" 
                                            className="form-control bg-light text-capitalize" 
                                            value={user.role} 
                                            disabled 
                                        />
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-bold">{t('auth.name')}</label>
                                    <input 
                                        type="text" 
                                        className="form-control" 
                                        value={name} 
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>

                                <div className="d-flex justify-content-end">
                                    <button type="submit" className="btn btn-primary fw-bold d-flex align-items-center gap-2">
                                        <Save size={18} /> {t('profile.save')}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="card border-danger border-opacity-25 shadow-sm">
                        <div className="card-header bg-danger bg-opacity-10 text-danger border-0 pt-3 px-4">
                            <h5 className="fw-bold d-flex align-items-center gap-2">
                                <Trash2 size={20}/> {t('profile.deleteTitle')}
                            </h5>
                        </div>
                        <div className="card-body p-4">
                            <p className="text-muted">{t('profile.deleteWarning')}</p>
                            <button onClick={handleDelete} className="btn btn-outline-danger fw-bold">
                                {t('profile.deleteConfirm')}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Profile;