import React, { useState } from 'react';

const Form = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        dob: '',
        height: ''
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

                <div className="input-group">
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

                <button type="submit" className="submit-btn">
                    Taleyimi Göstər
                </button>
            </form>
        </div>
    );
};

export default Form;
