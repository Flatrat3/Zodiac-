import React, { useState } from 'react';

const Form = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        dob: '',
        time: '12:00',
        height: '',
        latitude: '40.4093',
        longitude: '49.8671',
        timezone: '4'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.name && formData.dob && formData.height) {
            onSubmit(formData);
        }
    };

    return (
        <div className="glass-card form-container animate-fade-in">
            <h1 className="title">Kosmik Tale</h1>
            <p className="subtitle">Ulduzların sizin üçün nə hazırladığını kəşf edin</p>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="name">Adınız</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Adınızı daxil edin"
                        required
                        className="input-field"
                    />
                </div>

                <div className="row-group">
                    <div className="input-group half">
                        <label htmlFor="dob">Doğum Tarixi</label>
                        <input
                            type="date"
                            id="dob"
                            name="dob"
                            value={formData.dob}
                            onChange={handleChange}
                            required
                            className="input-field"
                        />
                    </div>
                    <div className="input-group half">
                        <label htmlFor="time">Doğum Saatı</label>
                        <input
                            type="time"
                            id="time"
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            required
                            className="input-field"
                        />
                    </div>
                </div>

                <div className="input-group">
                    <label htmlFor="height">Boyunuz (sm)</label>
                    <input
                        type="number"
                        id="height"
                        name="height"
                        value={formData.height}
                        onChange={handleChange}
                        placeholder="məs. 175"
                        required
                        className="input-field"
                    />
                </div>

                <details className="advanced-options">
                    <summary>Əlavə Məlumatlar (Dəqiq Xəritə Üçün)</summary>
                    <div className="row-group">
                        <div className="input-group third">
                            <label htmlFor="latitude">Enlik</label>
                            <input
                                type="number"
                                step="any"
                                id="latitude"
                                name="latitude"
                                value={formData.latitude}
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>
                        <div className="input-group third">
                            <label htmlFor="longitude">Uzunluq</label>
                            <input
                                type="number"
                                step="any"
                                id="longitude"
                                name="longitude"
                                value={formData.longitude}
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>
                        <div className="input-group third">
                            <label htmlFor="timezone">Saat Qurşağı</label>
                            <input
                                type="number"
                                step="0.5"
                                id="timezone"
                                name="timezone"
                                value={formData.timezone}
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>
                    </div>
                </details>

                <button type="submit" className="submit-btn">
                    Taleyimi Göstər
                </button>
            </form>
        </div>
    );
};

export default Form;
