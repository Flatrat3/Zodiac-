import React, { useEffect, useState } from 'react';
import { getZodiacSign, ZODIAC_SIGNS } from '../utils/zodiac';

const Result = ({ data, onReset }) => {
    const [sign, setSign] = useState(null);
    const [signData, setSignData] = useState(null);
    const [dailyHoroscope, setDailyHoroscope] = useState(null);
    const [loadingHoroscope, setLoadingHoroscope] = useState(false);

    useEffect(() => {
        if (data.dob) {
            const s = getZodiacSign(data.dob);
            setSign(s);
            setSignData(ZODIAC_SIGNS[s]);
        }
    }, [data.dob]);

    useEffect(() => {
        if (sign) {
            setLoadingHoroscope(true);
            fetch(`https://horoscope-app-api.vercel.app/api/v1/get-horoscope/daily?sign=${sign.toLowerCase()}&day=today`)
                .then(res => res.json())
                .then(data => {
                    setDailyHoroscope(data.data.horoscope_data);
                    setLoadingHoroscope(false);
                })
                .catch(err => {
                    console.error("Failed to fetch horoscope", err);
                    setLoadingHoroscope(false);
                    setDailyHoroscope("Üzr istəyirik, gündəlik proqnozu yükləmək mümkün olmadı.");
                });
        }
    }, [sign]);

    if (!sign || !signData) return null;

    return (
        <div className="glass-card result-container animate-slide-up">
            <div className="result-header">
                <h2 className="greeting">Salam, {data.name}</h2>
                <div className="zodiac-badge">
                    <span className="sign-icon">{getIconForSign(sign)}</span>
                    <span className="sign-name">{signData.label}</span>
                </div>
            </div>

            <div className="info-grid extended-grid">
                <div className="info-item">
                    <label>Ünsür</label>
                    <p>{signData.element}</p>
                </div>
                <div className="info-item">
                    <label>Planet</label>
                    <p>{signData.rulingPlanet}</p>
                </div>
                <div className="info-item">
                    <label>Qrup</label>
                    <p>{signData.group}</p>
                </div>
            </div>

            <div className="section personality-section">
                <h3>Xarakterik Xüsusiyyətlər</h3>
                <p className="long-text">{signData.personality}</p>
            </div>

            <div className="section details-section">
                <h3>Detallı Məlumat</h3>
                <ul className="details-list">
                    <li><strong>Uğurlu Gün:</strong> {signData.luckyDay}</li>
                    <li><strong>Uğurlu Rəqəm:</strong> {signData.luckyNumber}</li>
                    <li><strong>Uğurlu Daş:</strong> {signData.luckyStone}</li>
                    <li><strong>Uğurlu Rəng:</strong> {signData.luckyColor}</li>
                    <li><strong>Uğurlu Çiçək:</strong> {signData.luckyFlower}</li>
                    <li><strong>Uğurlu Qoxu:</strong> {signData.luckyScent}</li>
                    <li><strong>Ən Qabarıq Xüsusiyyət:</strong> {signData.trait}</li>
                    <li><strong>Ən Böyük İdeal:</strong> {signData.ideal}</li>
                    <li><strong>Ən Böyük Səhv:</strong> {signData.mistake}</li>
                    <li><strong>Ən Böyük Arzu:</strong> {signData.desire}</li>
                    <li><strong>Sevdiyi Musiqi:</strong> {signData.music}</li>
                    <li><strong>Ehtimal Olunan Xəstəliklər:</strong> {signData.diseases}</li>
                </ul>
            </div>

            <div className="section compatibility-section">
                <h3>Uyğunluq</h3>
                <div className="compatibility-box">
                    <p><strong>Yaxşı yola getdikləri:</strong> {signData.compatible}</p>
                    <p><strong>Yola getmədikləri:</strong> {signData.incompatible}</p>
                </div>
            </div>

            <div className="section fortune-section">
                <h3>Sizi Nə Gözləyir (Ümumi)</h3>
                <p className="fortune-text">"{signData.fortune}"</p>
            </div>

            <div className="section daily-section">
                <h3>Gündəlik Bürclər (API - İngiliscə)</h3>
                {loadingHoroscope ? (
                    <p className="loading-text">Ulduzlar oxunur...</p>
                ) : (
                    <p className="daily-text">{dailyHoroscope}</p>
                )}
            </div>

            <button onClick={onReset} className="reset-btn">
                Yenidən Yoxla
            </button>
        </div>
    );
};

function getIconForSign(sign) {
    const icons = {
        Aries: "♈", Taurus: "♉", Gemini: "♊", Cancer: "♋",
        Leo: "♌", Virgo: "♍", Libra: "♎", Scorpio: "♏",
        Sagittarius: "♐", Capricorn: "♑", Aquarius: "♒", Pisces: "♓"
    };
    return icons[sign] || "⭐";
}

export default Result;
